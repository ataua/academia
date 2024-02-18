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
    H5,
} from "@blueprintjs/core"
import { useToaster } from "@/(context)/toasterctx"
import { SyntheticEvent, useCallback, useEffect, useMemo, useRef, useState } from "react"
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

const InstructorClassesComponent = ( { studios }: { studios: IFullStudio[] } ) => {
    const { data: session } = useSession()
    const { setToast } = useToaster()
    const nameRef = useRef<HTMLInputElement>( null )
    const [ selectedStudio, setSelectedStudio ] = useState<IFullStudio | undefined>( undefined )
    const [ selectedRoom, setSelectedRoom ] = useState<IFullRoom | undefined>( undefined )
    const [ priceInputValue, setPriceInputValue ] = useState( '250,00' )
    const [ eventDuration, setEventDuration ] = useState( 60 )
    const [ eventInterval, setEventInterval ] = useState( 30 )
    const [ availableSpots, setAvailableSpots ] = useState( 20 )
    const { data: events, mutate } = useSWR<IFullEvent[]>( 'events',
        () => api.client.get( '/events' )
            .then( ( { data } ) => data.filter( ( evt: IFullEvent ) => ( evt.type === 'class' ) ).map( ( evt: IFullEvent ) => ( {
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

    const eventPropGetter = useCallback( ( { instructorId, roomId }: any ) => (
        // Define estilos dos eventos
        {
            // eventos de outros instrutores na sala atual
            ...( instructorId !== session?.user?.id && {
                className: '!bg-red-600'
            } ),
            // eventos do usuário atual em outras salas
            ...( roomId !== selectedRoom?.id && {
                className: '!bg-violet-400'
            } ),
        }
    ), [ selectedRoom?.id, session?.user?.id ] )

    const hasTimeConflict = useCallback( ( evStart: Date, evEnd: Date, id?: number ) => {
        // Identifica se o horário pesquisado (evStart, evEnd) se sobrepõe ao de outros eventos, do próprio usuário ou de outros usuários na mesma sala
        if ( !userEvents ) {
            return false
        }
        // pega todos os eventos do mesmo dia do evento atual para comparação
        for ( const existingEvent of [ ...userEvents.filter( evt => evt.start.getDate() === evStart.getDate() ), ...backgroundEvents.filter( evt => evt.start.getDate() === evStart.getDate() ) ].filter( evt => evt.id !== id ) ) {
            // Termina antes do começo do outro evento
            const isBefore = evEnd <= existingEvent.start
            // Começa depois do fim do outro evento
            const isAfter = evStart >= existingEvent.end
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
            return
        }
        if ( new Date( slot.start ) < new Date() ) {
            setToast( {
                message: 'Não é possível criar / alterar eventos em horários passados',
                intent: 'danger',
                icon: 'error',
                key: Date.now()
            } )
            return
        }
        const minH = new Date( new Date( slot.start ).setHours( 7, 0, 0, 0 ) )
        let maxH = new Date( new Date( slot.end ).setHours( 22, 0, 0, 0 ) )
        if ( slot.end.getDate() > slot.start.getDate() ) {
            // Se clicar no slot do dia inteiro, o horário final é o dia seguinte às 0:00
            maxH = new Date( maxH.setDate( maxH.getDate() - 1 ) )
        }
        const startTime: Date = slot.start.valueOf() < minH.valueOf() ? minH : slot.start as Date;
        const endTime: Date = slot.end.valueOf() > maxH.valueOf() ? maxH : slot.end as Date;

        const newEvents: IEvent[] = []
        for ( let i = startTime.valueOf(); i < endTime.valueOf(); i += ( eventDuration + eventInterval ) * 60000 ) {
            const newEvent: IEvent = {
                name: nameRef.current?.value as string,
                price: Number( priceInputValue.replace( /\D/g, '' ) ),
                roomId: selectedRoom?.id as number,
                type: 'class',
                priceType: 'monthly',
                repeat: 0,
                instructorId: session!.user.id,
                availableSpots: availableSpots,
                isAuthorized: true,
                start: new Date( i ),
                end: new Date( i + eventDuration * 60000 ),
            };

            if ( !hasTimeConflict( newEvent.start, newEvent.end ) && newEvent.start > new Date() ) {
                newEvents?.push( newEvent );
            }
        }
        if ( newEvents.length > 0 ) {
            api.client.post( '/events', newEvents )
                .then( ( { data, status } ) => {
                    if ( status === 201 ) {
                        mutate()
                    }
                } )
                .catch( error => {
                    console.log( error )
                } )
        }
    }, [ setToast, eventDuration, eventInterval, priceInputValue, selectedRoom?.id, session, availableSpots, hasTimeConflict, mutate ] );

    const handleChangeEvent = useCallback( ( { event: evt, start, end }: EventInteractionArgs<object> ): void => {
        if ( new Date( start ) < new Date() ) {
            setToast( {
                message: 'Não é possível criar / alterar eventos em horários passados',
                intent: 'danger',
                icon: 'error',
                key: Date.now()
            } )
            return
        }
        if ( start >= end ) {
            setToast( {
                message: 'O horário inicial deve ser menor que o final',
                intent: 'danger',
                icon: 'error',
                key: Date.now()
            } )
            return
        }
        if ( ( evt as IFullEvent )?.instructorId !== session?.user?.id ) {
            setToast( {
                message: 'Não é possível alterar eventos criados por outros usuários',
                intent: 'danger',
                icon: 'error',
                key: Date.now()
            } )
            return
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
    }, [ hasTimeConflict, mutate, session?.user?.id, setToast ] );

    const handleDeleteEvent = useCallback( ( evt: object, e: SyntheticEvent<HTMLElement, Event> ) => {
        if ( new Date( ( evt as IFullEvent ).end ) < new Date() ) {
            setToast( {
                message: 'Não é possível alterar / cancelar eventos já encerrados',
                intent: 'danger',
                icon: 'error',
                key: Date.now()
            } )
            return
        }
        if ( ( evt as IFullEvent ).instructorId === session?.user.id ) {
            e.stopPropagation();
            api.client.delete( `/events/${ ( evt as IFullEvent ).id }` )
                .then( ( { status } ) => {
                    if ( status === 204 ) {
                        mutate()
                    }
                } )
        }
    }, [ session?.user.id, setToast, mutate ] );

    const isResizable = useCallback( ( event: object ) => ( event as IFullEvent ).instructorId === session?.user.id, [ session?.user.id ] )

    const dayPropGetter = useCallback( ( day: any ) => ( {
        ...( day.getDay() === 0 && {
            className: '!w-0 !hidden'
        } ),
        ...( day.getDay() === 6 && {
            className: '!bg-yellow-50'
        } )
    } ), [] )

    return <>
        <H1>Cadastrar Aulas</H1>

        <Section
            title='Dados da aula'
            icon={ <FaClipboardList size={ 25 } /> }
            className='w-full mb-4 rounded-md text-a1'
        >

            <div className='flex flex-col p-4 m-4 gap-2 rounded-md border border-gray-300 bp5-elevation-2 bg-orange-200 text-b1' >
                <label
                    className='w-full flex flex-row gap-6'
                >
                    <h5 className='min-w-[90px]'>Título</h5>
                    <input
                        type='text'
                        name='name'
                        ref={ nameRef }
                        defaultValue='Hatha Yoga'
                        className='w-full'
                    />
                </label>

                <div className='w-full flex flex-col md:flex-row gap-2'>
                    <label
                        className='w-full flex flex-row gap-6'
                    >
                        <h5 className='min-w-[90px]'>Vagas</h5>
                        <input
                            type="number"
                            min={ 1 }
                            value={ availableSpots }
                            onChange={ e => setAvailableSpots( Number( e.target.value ) ) }
                            className='max-w-[6rem]'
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
                <div className='w-full flex flex-col md:flex-row gap-2'>
                    <label
                        className='w-full flex flex-row gap-6'
                    >
                        <h5 className='min-w-[90px]'>Duração</h5>
                        <input
                            type="number"
                            min={ 1 }
                            value={ eventDuration }
                            onChange={ e => setEventDuration( Number( e.target.value ) ) }
                            className='max-w-[6rem]'
                        />
                    </label>
                    <label
                        className='w-full flex flex-row gap-6'
                    >
                        <h5 className='min-w-[90px]'>Intervalo</h5>
                        <input
                            type="number"
                            min={ 1 }
                            value={ eventInterval }
                            onChange={ e => setEventInterval( Number( e.target.value ) ) }
                            className='max-w-[6rem]'
                        />
                    </label>
                </div>
            </div>

        </Section >

        <Section
            title='Local'
            icon={ <FaHouseChimneyWindow size={ 25 } /> }
            className='w-full mb-4 rounded-md text-a1'
        >

            <div className='flex flex-col p-4 m-4 gap-2 rounded-md border border-gray-300 bp5-elevation-2 bg-orange-200 text-b1' >
                <div className='w-full flex flex-col gap-2'>
                    <h5 className='w-full'>Estúdio</h5>
                    <div
                        className="flex gap-2 flex-wrap"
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

        </Section >

        <Section title='Calendário' className='rounded-md relative'>

            <div className='px-4 w-full flex flex-col sm:flex-row gap-2 content-center justify-between'>
                <span className='flex flex-row flex-nowrap gap-2'>
                    <div className="w-4 h-4 bg-red-600 rounded-full"></div>
                    <span>Horários ocupados</span>
                </span>
                <span className='flex flex-row flex-nowrap gap-2'>
                    <div className="w-4 h-4 bg-violet-400 rounded-full sm:ml-4"></div>
                    <span>Seus horários, em outras salas</span>
                </span>
                <span>
                    <span className='sm:ml-4'>* duplo clique no aula para deletar</span>
                </span>
            </div>

            <Divider />

            <div className='px-4 w-full flex flex-col gap-2 content-center justify-between'>
                <span className=''>* clique num espaço livre para criar uma nova aula. Selecione um intervalo de tempo (clique e arraste) para definir várias aulas dentro desse intervalo.</span>
                <span className=''>** arraste as bodas do evento para cima ou para baixo para alterar o horário de início ou fim.</span>
                <span className=''>*** clique no evento para editá-lo; clique e arraste para alterar seu horário e data.</span>
            </div>

            <Divider />

            { selectedRoom
                ? <DnDCalendar
                    selectable={ true }
                    onSelectSlot={ handleCreateEvent }
                    onDoubleClickEvent={ handleDeleteEvent }
                    enableAutoScroll={ true }
                    resourceTitleAccessor={ event => ( event as IFullEvent ).title }
                    resourceIdAccessor={ event => ( event as IFullEvent ).id }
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
                    className="w-full h-full"
                />
                : <p className='p-4 text-center'>Selecione uma sala</p>
            }

        </Section>
    </>
}

const InstructorClasses = ( { studios }: { studios: IFullStudio[] } ) => (
    <WithAuth role='instructor'>
        <InstructorClassesComponent studios={ studios } />
    </WithAuth>
)

export default InstructorClasses
