import 'react-big-calendar/lib/css/react-big-calendar.css';
import 'react-big-calendar/lib/addons/dragAndDrop/styles.css';
import WithAuth from "@/(components)/WithAuth"
import type { GetServerSideProps } from 'next'
import { IEvent, IFullEvent, IFullRoom, IFullStudio } from "@/(types)/models"
import {
    H1,
    Section,
    Button,
    Divider,
    Dialog,
    H2,
} from "@blueprintjs/core"
import { useToaster } from "@/(context)/toasterctx"
import { SyntheticEvent, useCallback, useMemo, useRef, useState } from "react"
import { end, formats, localizer, messages, start } from "@/(lib)/calendar"
import { useSession } from "next-auth/react"
import api from "@/(lib)/axios"
import useSWR from 'swr';
import ReactInputMask from 'react-input-mask';
import withDragAndDrop, { EventInteractionArgs } from 'react-big-calendar/lib/addons/dragAndDrop'
import { Calendar } from 'react-big-calendar';
import { FaClipboardList, FaHouseChimneyWindow } from 'react-icons/fa6';
import fullName from '@/(lib)/fullname';
const DnDCalendar = withDragAndDrop( Calendar )

export const getServerSideProps = ( async ( context ) => {
    const studios = await api.server( context )
        .get( `/studios` )
        .then( ( { data } ) => data )
    return { props: { studios } }
} ) satisfies GetServerSideProps<{ studios: IFullStudio[] }>

const InstructorEventsComponent = ( { studios }: { studios: IFullStudio[] } ) => {
    const { data: session } = useSession()
    const { setToast } = useToaster()
    const nameRef = useRef<HTMLInputElement>( null )
    const eventForm = useRef<HTMLFormElement>( null )
    const [ selectedStudio, setSelectedStudio ] = useState<IFullStudio | undefined>( undefined )
    const [ eventPopup, setEventPopup ] = useState<{ show: boolean, event: IFullEvent | undefined }>( { show: false, event: undefined } )
    const [ selectedRoom, setSelectedRoom ] = useState<IFullRoom | undefined>( undefined )
    const [ priceInputValue, setPriceInputValue ] = useState( '250,00' )
    const [ availableSpots, setAvailableSpots ] = useState( '20' )
    const { data: events, mutate } = useSWR<IFullEvent[]>( 'events',
        () => api.client.get( '/events' )
            .then( ( { data } ) => data
                .filter( ( evt: IFullEvent ) => ( evt.type === 'meeting' ) )
                .map( ( evt: IFullEvent ) => ( {
                    ...evt,
                    start: new Date( evt.start ),
                    end: new Date( evt.end ),
                    title: `${ evt.name } - ${ fullName( evt.instructor!.name, evt.instructor!.lastName ) } (${ evt.availableSpots } vagas)`,
                    allDay: false
                } ) ) )
        , { fallbackData: [] }
    )

    const [ userEvents = [], backgroundEvents = [] ] = useMemo(
        () => {
            // userEvents = eventos do usuário na sala ativa
            const userEvents = events?.filter( evt => evt.roomId === selectedRoom?.id && evt.instructorId === session?.user?.id )
            // backgroundEvents = eventos de outros usuários na sala ativa
            const bgEvents = events?.filter( evt => evt.roomId === selectedRoom?.id && evt.instructorId !== session?.user?.id )
            // userOccupied = eventos do usuário nas outras salas
            const userOccupied = events?.filter( evt => evt.roomId !== selectedRoom?.id && evt.instructorId === session?.user?.id )
            // backgroundEvents = horários ocupados, indisponíveis para novos agendamentos
            return [ userEvents, bgEvents?.concat( userOccupied ?? [] ) ]
        },
        [ events, selectedRoom?.id, session?.user?.id ]
    )

    const eventPropGetter = useCallback( ( { instructorId, roomId, isAuthorized }: any ) => (
        // Define estilos dos eventos
        {
            // eventos de outros instrutores na sala atual
            ...( instructorId !== session?.user?.id && {
                className: '!bg-red-500'
            } ),
            // eventos do usuário atual
            ...( instructorId === session?.user?.id && {
                // eventos em outra sala
                ...( roomId !== selectedRoom?.id
                    ? { className: '!bg-violet-400' }
                    // eventos na sala atual, não autorizados
                    : !isAuthorized && { className: '!bg-yellow-400 !text-b1' } )
            } ),
        }
    ), [ selectedRoom?.id, session?.user?.id ] )

    const hasTimeConflict = useCallback( ( start: Date, end: Date, id?: number ) => {
        // Identifica se o horário pesquisado (start, end) se sobrepõe ao de outros eventos, do próprio usuário ou de outros usuários na mesma sala
        if ( !userEvents ) {
            return false
        }
        // pega todos os eventos do mesmo dia do evento atual para comparação
        for ( const existingEvent of [ ...userEvents.filter( evt => evt.start.getDate() === start.getDate() ), ...backgroundEvents.filter( evt => evt.start.getDate() === start.getDate() ) ].filter( evt => evt.id !== id ) ) {
            // Termina antes do começo do outro evento
            const isBefore = end <= existingEvent.start
            // Começa depois do fim do outro evento
            const isAfter = start >= existingEvent.end
            // se não termina antes nem começa depois, há sobreposição
            if ( !isBefore && !isAfter ) {
                return true
            }
        }
        return false
    }, [ backgroundEvents, userEvents ] )

    const handleCreateEvent = useCallback( ( slot: any ) => {
        if ( slot.start >= slot.end ) {
            setToast( {
                message: 'O horário inicial deve ser menor que o final',
                intent: 'danger',
                icon: 'error',
                key: Date.now()
            } )
            return false
        }
        if ( new Date( slot.start ) < new Date() ) {
            setToast( {
                message: 'Não é possível criar / alterar eventos em horários passados',
                intent: 'danger',
                icon: 'error',
                key: Date.now()
            } )
            return false;
        }
        const minH = new Date( new Date( slot.start ).setHours( 7, 0, 0, 0 ) )
        let maxH = new Date( new Date( slot.end ).setHours( 22, 0, 0, 0 ) )
        if ( slot.end.getDate() > slot.start.getDate() ) {
            // Se clicar no slot do dia inteiro, o horário final é o dia seguinte às 0:00
            maxH = new Date( maxH.setDate( maxH.getDate() - 1 ) )
        }
        const startTime: Date = slot.start.valueOf() < minH.valueOf() ? minH : slot.start as Date;
        const endTime: Date = slot.end.valueOf() > maxH.valueOf() ? maxH : slot.end as Date;

        const newEvent: IEvent = {
            name: nameRef.current?.value as string,
            price: Number( priceInputValue.replace( /\D/g, '' ) ),
            roomId: selectedRoom?.id as number,
            type: 'meeting',
            priceType: 'monthly',
            repeat: 0,
            instructorId: session!.user.id,
            availableSpots: parseInt( availableSpots ),
            isAuthorized: session?.user?.role === 'instructor2' || session?.user?.isAdmin || false,
            start: startTime,
            end: endTime,
        };

        if ( !hasTimeConflict( newEvent.start, newEvent.end ) ) {
            api.client.post( '/events', newEvent )
                .then( ( { status } ) => {
                    if ( status === 201 ) {
                        mutate()
                    }
                } )
                .catch( error => {
                    console.log( error )
                } )
        } else {
            setToast( {
                message: 'Horário indisponível',
                intent: 'danger',
                icon: 'error',
                key: Date.now()
            } )
        }

    }, [ availableSpots, hasTimeConflict, mutate, priceInputValue, selectedRoom?.id, session, setToast ] );

    const handleChangeEvent = useCallback( ( { event: evt, start, end }: EventInteractionArgs<object> ): void | false => {
        if ( start >= end ) {
            setToast( {
                message: 'O horário inicial deve ser menor que o final',
                intent: 'danger',
                icon: 'error',
                key: Date.now()
            } )
            return false
        }
        if ( ( evt as IFullEvent ).start < new Date() ) {
            setToast( {
                message: 'Não é possível criar / alterar eventos em horários passados',
                intent: 'danger',
                icon: 'error',
                key: Date.now()
            } )
            return false
        }
        if ( !hasTimeConflict( start as Date, end as Date, ( evt as IFullEvent ).id ) ) {
            api.client.patch( `/events/${ ( evt as IFullEvent ).id }`, { start, end } )
                .then( ( { status } ) => {
                    if ( status === 200 ) {
                        mutate()
                    }
                } )
        } else {
            setToast( {
                message: 'Horário indisponível',
                intent: 'danger',
                icon: 'error',
                key: Date.now()
            } )
        }
    }, [ hasTimeConflict, mutate, setToast ] );

    const handleDeleteEvent = ( evt: object ) => {
        if ( new Date( ( evt as IFullEvent ).start ) < new Date() ) {
            setToast( {
                message: 'Não é possível criar / alterar eventos em horários passados',
                intent: 'danger',
                icon: 'error',
                key: Date.now()
            } )
            setEventPopup( { show: false, event: undefined } )
            return false
        }
        if ( ( evt as IFullEvent ).instructorId === session?.user.id ) {
            api.client.delete( `/events/${ ( evt as IFullEvent ).id }` )
                .then( ( { status } ) => {
                    if ( status === 204 ) {
                        mutate()
                        setEventPopup( { show: false, event: undefined } )
                    } else {
                        setToast( {
                            message: 'Erro ao deletar evento',
                            intent: 'danger',
                            icon: 'error',
                            key: Date.now()
                        } )
                    }
                } )
        }
    }

    const handleUpdateEvent = () => {
        if ( !eventForm.current ) return false
        const eventData = new FormData( eventForm.current );
        const eventInfo = Object.fromEntries( eventData )
        if ( new Date( eventPopup!.event!.start ) < new Date() ) {
            setToast( {
                message: 'Não é possível criar / alterar eventos em horários passados',
                intent: 'danger',
                icon: 'error',
                key: Date.now()
            } )
            setEventPopup( { show: false, event: undefined } )
            return false
        }
        api.client.patch(
            `/events/${ eventPopup.event!.id }`,
            eventInfo
        )
            .then( ( { status } ) => {
                if ( status === 200 ) {
                    mutate();
                    setEventPopup( { show: false, event: undefined } )
                } else {
                    setToast( {
                        message: 'Erro ao atualizar evento',
                        intent: 'danger',
                        icon: 'error',
                        key: Date.now()
                    } )
                }
            } )
            .catch( ( { response: { data } } ) => {
                setToast( {
                    message: 'Erro ao atualizar evento',
                    intent: 'danger',
                    icon: 'error',
                    key: Date.now()
                } )
                console.log( data.message )
            } )
    }

    const isResizable = useCallback( ( event: object ) => ( event as IFullEvent ).instructorId === session?.user.id, [ session?.user.id ] )

    const handleSelectEvent = useCallback( ( event: object, e: SyntheticEvent<HTMLElement, Event> ) => {
        e.preventDefault()
        if ( ( event as IFullEvent ).instructorId === session?.user.id ) {
            setEventPopup( { show: true, event: event as IFullEvent } )
        }
    }, [ session?.user.id ] )

    const dayPropGetter = useCallback( ( day: any ) => ( {
        ...( day.getDay() === 0 && {
            className: '!w-0 !hidden'
        } ),
        ...( day.getDay() === 6 && {
            className: '!bg-yellow-50'
        } )
    } ), [] )

    return <>
        <H1>Cadastrar Eventos</H1>

        <Section
            title='Dados do evento'
            icon={ <FaClipboardList size={ 25 } /> }
            className='w-full mb-4 rounded-md text-b1'
        >
            <div className='flex flex-col p-4 m-4 gap-2 rounded-md border border-gray-300 bp5-elevation-2 bg-indigo-200 text-b1' >

                <label
                    className='w-full flex flex-row gap-6'
                >
                    <h5 className='min-w-[90px]'>Título</h5>
                    <input
                        type='text'
                        name='name'
                        ref={ nameRef }
                        defaultValue='Novo evento'
                        className='w-full'
                    />
                </label>

                <div className='w-full flex flex-col md:flex-row gap-2'>
                    <label
                        className='w-full flex flex-row gap-6'
                    >
                        <h5 className='min-w-[90px]'>Vagas</h5>
                        <input
                            type='number'
                            name='availableSpots'
                            value={ availableSpots }
                            onChange={ e => setAvailableSpots( e.target.value ) }
                            className='w-[6rem]'
                        />
                    </label>
                    <label
                        className='w-full flex flex-row gap-6'
                    >
                        <h5 className='min-w-[90px]'>Preço</h5>
                        <ReactInputMask
                            name='price'
                            mask='999,00'
                            value={ priceInputValue }
                            onChange={ e => setPriceInputValue( e.target.value ) }
                            maskChar=''
                            className='w-[6rem]'
                        />
                    </label>
                </div>
            </div>
        </Section>

        <Section
            title='Local'
            icon={ <FaHouseChimneyWindow size={ 25 } /> }
            className='w-full mb-4 rounded-md text-b1'
        >
            <div className='flex flex-col p-4 m-4 gap-2 rounded-md border border-gray-300 bp5-elevation-2 bg-indigo-200 text-b1' >

                <div className='w-full flex flex-col gap-2'>
                    <h5 className='w-full'>Estúdio</h5>
                    <div
                        className="flex flex-wrap gap-2"
                    >
                        { studios.map( ( { id, name } ) => (
                            <Button
                                key={ id }
                                className='btn'
                                intent={ selectedStudio?.id === id ? 'primary' : undefined }
                                text={ name }
                                type='button'
                                onClick={ () => {
                                    setSelectedStudio( studios.find( studio => studio.id === id ) )
                                    if ( selectedStudio?.id !== id ) setSelectedRoom( undefined )
                                } }
                            />
                        ) ) }
                    </div>
                </div>

                <div className='w-full flex flex-col gap-2'>
                    <h5 className='w-full'>Sala</h5>
                    <div
                        className="flex gap-2 flex-wrap"
                    >
                        { selectedStudio
                            ? selectedStudio?.rooms?.map( ( { id, name } ) => (
                                <Button
                                    key={ id }
                                    className='btn'
                                    onClick={ () => setSelectedRoom( selectedStudio?.rooms?.find( room => room.id === id ) ) }
                                    text={ name }
                                    intent={ selectedRoom?.id === id ? 'primary' : undefined }
                                    type='button'
                                />
                            ) )
                            : <div><p className='text-red-600'>Favor escolher um estúdio.</p></div>
                        }
                    </div>
                </div>

            </div>
        </Section>

        <Section title='Calendário' className='rounded-md'>
            <div className='px-4 w-full flex flex-col sm:flex-row gap-2 content-center justify-between'>
                <span className='flex flex-row flex-nowrap gap-2'>
                    <div className="w-4 h-4 bg-red-600 rounded-full"></div>
                    <span>Horários ocupados</span>
                </span>
                <span className='flex flex-row flex-nowrap gap-2'>
                    <div className="w-4 h-4 bg-violet-400 rounded-full sm:ml-4"></div>
                    <span>Meus horários, em outras salas</span>
                </span>
                <span className='flex flex-row flex-nowrap gap-2'>
                    <div className="w-4 h-4 bg-yellow-400 rounded-full sm:ml-4"></div>
                    <span>Evento com autorização pendente</span>
                </span>
            </div>
            <Divider />

            <div className='px-4 w-full flex flex-col gap-2 content-center justify-between'>
                <span className=''>*clique num espaço livre para criar novo evento. Selecione um intervalo de tempo (clique e arraste) para definir o horário total do evento.</span>
                <span className=''>** arraste as bodas do evento para cima ou para baixo para alterar o horário de início ou fim.</span>
                <span className=''>*** clique no evento para editá-lo; clique e arraste para alterar seu horário</span>
            </div>
            <Divider />

            <div className='w-full flex flex-row gap-6 content-center'>
                <div className='w-full flex flex-row gap-6 content-center'>
                    { selectedRoom
                        ? <DnDCalendar
                            selectable={ true }
                            onSelectSlot={ handleCreateEvent }
                            onSelectEvent={ handleSelectEvent }
                            resourceTitleAccessor={ event => ( event as IFullEvent ).title }
                            resourceIdAccessor={ event => ( event as IEvent ).id }
                            localizer={ localizer }
                            events={ userEvents }
                            backgroundEvents={ backgroundEvents }
                            culture='pt-br'
                            eventPropGetter={ eventPropGetter }
                            dayPropGetter={ dayPropGetter }
                            messages={ messages }
                            defaultView="week"
                            views={ [ 'week' ] }
                            formats={ formats }
                            min={ start }
                            dayLayoutAlgorithm='no-overlap'
                            max={ end }
                            step={ 15 }
                            timeslots={ 2 }
                            allDayAccessor={ () => false }
                            showAllEvents={ false }
                            resizable={ true }
                            resizableAccessor={ isResizable }
                            onEventResize={ handleChangeEvent }
                            onEventDrop={ handleChangeEvent }
                            className="w-full"
                        />
                        : <p className='p-4 text-center text-red-600'>Selecione uma sala</p>
                    }
                </div>
            </div>
        </Section>

        <Dialog
            // icon="info-sign"
            isOpen={ eventPopup.show }
            onClose={ () => setEventPopup(
                { show: false, event: undefined } )
            }
            className='w-[30rem] p-4 rounded-md relative'
        >
            <H2 className='text-b1 text-center'>Dados do evento</H2>
            <Button
                icon='cross-circle'
                intent='danger'
                onClick={ () => setEventPopup( { show: false, event: undefined } ) }
                className='!rounded-full absolute right-2 top-2'
            />
            <form
                ref={ eventForm }
                className='flex flex-col gap-2'
            >
                { eventPopup.event && ( <>
                    <label>
                        <span className='w-20'>Nome: </span>
                        <input
                            type="text"
                            name='name'
                            defaultValue={ eventPopup.event!.name }
                            className='w-full'
                        />
                    </label>

                    <label>
                        <span className='w-20'>Descrição: </span>
                        <textarea
                            name='description'
                            rows={ 4 }
                            minLength={ 0 }
                            defaultValue={ eventPopup.event!.description }
                        />
                    </label>
                    <div className="flex flex-row gap-2 justify-between">
                        <label>
                            <span className='w-20'>Vagas</span>
                            <input
                                type='number'
                                name='availableSpots'
                                defaultValue={ eventPopup.event!.availableSpots }
                                onChange={ e => setAvailableSpots( e.target.value ) }
                                className='w-[6rem] -ml-[16px]'
                            />
                        </label>

                        <label>
                            <span className='w-20'>Preço: </span>
                            <ReactInputMask
                                mask='999,00'
                                name='price'
                                defaultValue={ eventPopup.event!.price }
                                className='w-28 ml-auto'
                            />
                        </label>
                    </div>

                    <div className="flex flex-row gap-2 mt-2">
                        { eventPopup.event.end >= new Date() ? (
                            <>
                                <Button
                                    intent='danger'
                                    text='Cancelar evento'
                                    onClick={ ( () => handleDeleteEvent( eventPopup?.event! ) ) }
                                    className='btn ml-auto'
                                />
                                <Button
                                    intent='primary'
                                    text='Alterar'
                                    onClick={ handleUpdateEvent }
                                    className='btn'
                                />
                            </>
                        ) : (
                            <p>Evento encerrado. Não é possível alterar.</p>
                        ) }
                    </div>
                </> )
                }
            </form>
        </Dialog >
    </>
}

const InstructorEvents = ( { studios }: { studios: IFullStudio[] } ) => (
    <WithAuth role='instructor'>
        <InstructorEventsComponent studios={ studios } />
    </WithAuth>
)

export default InstructorEvents
