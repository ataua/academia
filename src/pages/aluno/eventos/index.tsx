import 'react-big-calendar/lib/css/react-big-calendar.css';
import 'react-big-calendar/lib/addons/dragAndDrop/styles.css';
import WithAuth from "@/(components)/WithAuth"
import type { GetServerSideProps } from 'next'
import { Button, Card, Dialog, Divider, H1, H2, H5, Intent, Section } from "@blueprintjs/core"
import { RiAdminFill } from 'react-icons/ri';
import { IEvent, IFullEvent, IFullStudio, IFullUser } from '@/(types)/models';
import { memo, useCallback, useMemo, useState } from 'react';
import { Calendar } from 'react-big-calendar';
import api from '@/(lib)/axios';
import { end, formats, localizer, messages, start } from '@/(lib)/calendar';
import useSWR from 'swr';
import { useSession } from 'next-auth/react';
import { useToaster, danger } from '@/(context)/toasterctx';
import fullName from '@/(lib)/fullname';

export const getServerSideProps = ( async ( context ) => {
    try {
        const instructorsReq = await api.server( context ).get( `/instructors` )
        const studiosReq = await api.server( context ).get( `/studios` )

        const [ instructors, studios, mainEvents ] = await Promise.all( [ instructorsReq, studiosReq ] ).then( ( [ instructors, studios ] ) => [ instructors.data, studios.data ] )
        return { props: { instructors, studios } }
    } catch ( error: any ) {
        console.error( error.status, error.message )
        return { props: { instructors: [], studios: [] } }
    }
} ) satisfies GetServerSideProps<{ instructors: IFullUser[], studios: IFullStudio[] }>

const swrOptions = {
    dedupingInterval: 400, // requisições feitas nesse intervalo serão consideradas a mesma
    revalidateOnFocus: false, // altera comportamento padrão do SWR
    refreshInterval: 0 // não atualiza os dados automaticamente
}

const ButtonItem = memo( ( { intent, evt, onClick, isEnrolled }: { intent: Intent, evt: IFullEvent, onClick: () => void, isEnrolled?: boolean } ) => (
    <Card
        compact={ true }
        title={ evt.title }
        onClick={ evt.availableSpots <= 0 && !isEnrolled ? undefined : onClick }
        className={ `flex flex-row gap-4 flex-wrap !p-2 w-full ${ evt.availableSpots <= 0 && !isEnrolled ? 'cursor-not-allowed !bg-gray-300' : intent === 'success' ? 'cursor-pointer !bg-green-500' : 'cursor-pointer !bg-[#3174ad]' }` }
    >
        <span className={ `rounded-md py-1 px-2 !bg-white !text-black` }>{ `${ evt.start.toLocaleString().substring( 0, 17 ) } - ${ evt.end.toLocaleTimeString().substring( 0, 5 ) } ` }</span>
        <span className='!text-white font-bold'>{ `${ fullName( evt.instructor?.name, evt.instructor?.lastName ) } - ${ evt.name } ` }</span>
        <span className='!text-white font-bold'>{ `${ evt.room?.studio?.name }, sala ${ evt.room?.name } ( ${ evt.availableSpots } vagas)` }</span>
    </Card >
),
    // ( prevProps, nextProps ) => prevProps.isEnrolled === nextProps.isEnrolled
);
ButtonItem.displayName = 'ButtonItem';

const Events = memo( ( { instructors, studios }: { instructors: IFullUser[], studios: IFullStudio[] } ) => {
    const { data: session } = useSession()
    const { setToast } = useToaster()

    const [ eventPopup, setEventPopup ] = useState( { show: false, event: undefined as IFullEvent | undefined } )
    const [ selectedInstructor, setSelectedInstructor ] = useState<IFullUser | undefined>( undefined )
    const [ selectedStudio, setSelectedStudio ] = useState<IFullStudio | undefined>( undefined )

    const { data: userEvents = [], mutate: mutateUserEvents } = useSWR<IFullEvent[]>(
        'userEvents',
        async () => {
            const { data } = await api.client.get( `/users/${ session?.user.id }/events?type=meeting` )
            return data.map( ( evt: IFullEvent ) => ( {
                ...evt,
                start: new Date( evt.start ),
                end: new Date( evt.end ),
                title: `Sala: ${ selectedStudio?.rooms?.find( room => room.id === evt.roomId )?.name } - ${ evt.name } - ${ fullName( evt.instructor?.name, evt.instructor?.lastName ) } (${ evt.availableSpots } vagas)`,
                allDay: false
            } ) )
        },
        swrOptions
    )

    const { data: events = [], mutate: mutateMainEvents } = useSWR<IFullEvent[]>(
        'mainEvents',
        async () => {
            const { data } = await api.client.get( `/events?type=meeting&isAuthorized=true&t=${ new Date().getTime() }` )
            return data.map( ( evt: IFullEvent ) => ( {
                ...evt,
                start: new Date( evt.start ),
                end: new Date( evt.end ),
                title: `${ evt.name } - ${ fullName( evt.instructor?.name, evt.instructor?.lastName ) } (${ evt.availableSpots } vagas)`,
                allDay: false
            } ) )
        },
        swrOptions
    )

    const mainEvents = useMemo( () => {
        return events?.filter( ev => {
            // Verifica se selectedStudio e selectedInstructor são undefined
            const isStudioMatch = !selectedStudio || selectedStudio?.rooms?.some( room => room.id === ev.roomId );
            const isInstructorMatch = !selectedInstructor || ev.instructorId === selectedInstructor.id;

            // Retorna true se ambos os filtros forem verdadeiros ou se selectedStudio/selectedInstructor forem undefined
            return isStudioMatch && isInstructorMatch;
        } );
    }, [ events, selectedStudio, selectedInstructor ] );

    const availableInstructors = useMemo(
        () => {
            let filtered = instructors
            if ( selectedStudio ) {
                filtered = filtered?.filter( instr =>
                    mainEvents.some( evt =>
                        selectedStudio?.rooms?.some( room => room.id === evt.roomId && evt.instructorId === instr.id )
                    )
                );
            }
            return selectedStudio ? filtered : []
        },
        [ instructors, mainEvents, selectedStudio ]
    )

    const attendToEvent = useCallback( ( event: IFullEvent ): void => {
        try {
            api.client.post( `/users/${ session?.user.id }/events/${ event.id }` ).then( ( { data, status } ) => {
                if ( status === 201 ) {
                    mutateMainEvents()
                    mutateUserEvents( ( currentEvents = [] ) => [ ...currentEvents, event ] )
                    setEventPopup( { show: false, event: undefined } )
                } else {
                    setToast( danger( 'Erro ao agendar evento' ) )
                    console.log( data )
                }
            } )
        } catch ( error ) {
            setToast( danger( 'Erro ao agendar evento' ) )
            console.log( error )
        }
    }, [ mutateMainEvents, mutateUserEvents, session?.user.id, setToast ] )

    const dontAttendToEvent = useCallback( ( event: IFullEvent ): void => {
        try {
            api.client.delete( `/users/${ session?.user.id }/events/${ event.id }` )
                .then( ( { status, data } ): void => {
                    if ( status === 204 ) {
                        mutateMainEvents()
                        mutateUserEvents( currentEvents => currentEvents?.filter( evt => evt.id !== event.id ) )
                        setEventPopup( { show: false, event: undefined } )
                    } else {
                        setToast( danger( 'Erro ao cancelar evento' ) )
                        console.log( data )
                    }
                } )
        } catch ( error ) {
            setToast( danger( 'Erro ao cancelar evento' ) )
            console.log( error )
        }
    }, [ mutateMainEvents, mutateUserEvents, session?.user.id, setToast ] )

    const handleSelectEvent = useCallback( ( event: IFullEvent ): void => setEventPopup( { show: true, event } ), [ setEventPopup ] )

    const eventPropGetter = useCallback( ( { id, availableSpots }: any ) => (
        {
            ...( !!userEvents?.find( evt => evt.id === id ) && {
                className: '!bg-green-500'
            } ),
            // eventos com vagas esgotadas
            ...( !userEvents?.find( evt => evt.id === id ) && ( availableSpots <= 0 ) && {
                className: '!bg-gray-300 !pointer-events-none !cursor-not-allowed'
            } ),
        }
    ), [ userEvents ] )

    const handleSelectInstructor = useCallback( ( id: string ) => {
        const target = selectedInstructor?.id === id ? undefined : instructors.find( instructor => instructor?.id === id )
        setSelectedInstructor( target )
    }, [ instructors, selectedInstructor?.id ] )

    const handleSelectStudio = useCallback( ( id: number ) => {
        const target = selectedStudio?.id === id ? undefined : studios.find( studio => studio?.id === id )
        setSelectedStudio( target )
    }, [ selectedStudio?.id, studios ] )

    const dayPropGetter = useCallback( ( day: any ) => ( {
        ...( day.getDay() === 0 && { // domingo
            className: '!w-0 !hidden'
        } ),
        ...( day.getDay() === 6 && { // sábado
            className: '!bg-yellow-50'
        } )
    } ), [] )

    return <>
        < H1 > Agendar Eventos</H1>

        <Section
            title='Filtros'
            icon={ <RiAdminFill size={ 25 } /> }
            className='w-full mb-4 rounded-md'
        >
            <div className='flex flex-col p-4 m-4 gap-2 rounded-md border border-gray-300 bp5-elevation-2 bg-indigo-100 text-b1' >
                <div className='w-full flex flex-col'>
                    <H5 className='w-full'>Estúdio</H5>
                    <div
                        className="flex gap-2 flex-wrap"
                    >
                        { studios?.map( ( { id, name } ) => (
                            <Button
                                key={ id }
                                className='btn'
                                intent={ selectedStudio?.id === id ? 'primary' : undefined }
                                text={ name }
                                type='button'
                                onClick={ () => handleSelectStudio( id ) }
                            />
                        ) ) }
                    </div>
                </div>
            </div>

            <div className='flex flex-col p-4 m-4 gap-2 rounded-md border border-gray-300 bp5-elevation-2 bg-indigo-100 text-b1' >
                <div className='w-full flex flex-col'>
                    <H5 className='w-full'>Professor</H5>
                    <div
                        className="flex gap-2 flex-wrap"
                    >
                        { !!selectedStudio
                            ? !!availableInstructors.length
                                ? availableInstructors?.map( ( { id, name, lastName } ) => (
                                    <Button
                                        key={ id }
                                        className='btn'
                                        intent={ selectedInstructor?.id === id ? 'primary' : undefined }
                                        text={ `${ name } ${ lastName }` }
                                        type='button'
                                        onClick={ () => handleSelectInstructor( id ) }
                                    />
                                ) )
                                : <p>Não há eventos cadastradas para esse estúdio</p>
                            : <p>Por favor, selecione um estúdio</p>
                        }
                    </div>
                </div>
            </div>
        </Section>

        <Section title='Lista de Eventos' collapsible collapseProps={ { defaultIsOpen: true } } className='w-full mb-4 rounded-md' >
            <div className='px-4 w-full flex flex-col gap-2 content-center p-2'>
                { !!mainEvents?.length
                    ? mainEvents?.map( evt => {
                        const isEnrolled: boolean = !!userEvents?.find( userEvt => userEvt.id === evt.id )
                        const intent = isEnrolled ? 'success' : 'primary'
                        return <ButtonItem
                            intent={ intent as Intent }
                            evt={ evt }
                            key={ evt.id }
                            onClick={ () => handleSelectEvent( evt as IFullEvent ) }
                            isEnrolled={ isEnrolled }
                        />
                    } )
                    : <p>Não há eventos disponíveis. Confira os filtros utilizados.</p>
                }
            </div>
        </Section>

        <Section title='Calendário' collapsible collapseProps={ { defaultIsOpen: true } } className='rounded-md mb-4'>

            <div className='px-4 w-full flex flex-col sm:flex-row gap-2 content-center justify-between'>
                <span className='flex flex-row flex-nowrap gap-2'>
                    <div className="w-4 h-4 bg-[#3174ad] rounded-full"></div>
                    <span>Disponível</span>
                </span>
                {/* <span className='flex flex-row flex-nowrap gap-2'>
                    <div className="w-4 h-4 bg-violet-400 rounded-full sm:ml-4"></div>
                    <span>Aulas agendadas</span>
                </span> */}
                <span className='flex flex-row flex-nowrap gap-2'>
                    <div className="w-4 h-4 bg-green-500 rounded-full sm:ml-4"></div>
                    <span>Agendado</span>
                </span>
                <span>
                    <div className="w-4 h-4 bg-gray-300 rounded-full sm:ml-4"></div>
                    <span>Sem vagas</span></span>
            </div>

            <Divider />

            <div className='w-full flex flex-row gap-6 content-center'>
                <div className='w-full flex flex-row gap-6 content-center'>
                    {
                        <Calendar
                            selectable={ false }
                            onSelectEvent={ handleSelectEvent }
                            resourceTitleAccessor={ event => ( event as IFullEvent ).title }
                            resourceIdAccessor={ event => ( event as IEvent ).id }
                            localizer={ localizer }
                            events={ mainEvents }
                            culture='pt-br'
                            eventPropGetter={ eventPropGetter }
                            dayPropGetter={ dayPropGetter }
                            messages={ messages }
                            defaultView="week"
                            views={ [ 'week', 'day' ] }
                            formats={ formats }
                            min={ start }
                            max={ end }
                            dayLayoutAlgorithm='no-overlap'
                            step={ 15 }
                            timeslots={ 2 }
                            allDayAccessor={ () => false }
                            showAllEvents={ false }
                            className="w-full"
                        />
                    }
                </div>
            </div>
        </Section>

        <Dialog
            isOpen={ eventPopup.show }
            onClose={ () => setEventPopup(
                { show: false, event: undefined } )
            }
            className='w-[30rem] p-4 rounded-md relative'
        >
            <H2 className='text-b1 text-center'>{ eventPopup?.event?.name }</H2>
            <Button
                icon='cross-circle'
                intent='danger'
                onClick={ () => setEventPopup( { show: false, event: undefined } ) }
                className='!rounded-full absolute right-2 top-2'
            />
            <div
                className='flex flex-col gap-2'
            >
                { eventPopup.event && ( <>

                    <p>{ eventPopup.event!.description }</p>

                    <div className="flex flex-row gap-2 justify-between">
                        <div>
                            <strong>Data</strong>
                            <span className='text-b1 text-lg'>{ eventPopup.event!.start.toLocaleDateString() }</span>
                        </div>

                        <div>
                            <strong>Horário</strong>
                            <span className='text-b1 text-lg'>{ eventPopup.event!.start.toLocaleTimeString().substring( 0, 5 ) } - { eventPopup.event!.end.toLocaleTimeString().substring( 0, 5 ) }</span>
                        </div>

                        <div>
                            <strong>Preço</strong>
                            <span className='text-b1 text-lg'>R$ { String( eventPopup.event!.price / 100 ) },00</span>
                        </div>
                    </div>

                    <div className="flex flex-row gap-2 mt-2">

                        <div className='flex flex-row nowrap w-fit gap-2'>
                            <span className='font-bold'>Vagas: </span>
                            <span className='text-b1 text-lg'>{ eventPopup.event!.availableSpots }</span>
                        </div>
                        {
                            !!userEvents?.find( evt => evt.id === eventPopup.event?.id )
                                ? < Button
                                    icon='cross-circle'
                                    intent='danger'
                                    text='Cancelar Agendamento'
                                    onClick={ () => dontAttendToEvent( eventPopup.event! ) }
                                    className='btn ml-auto'
                                />
                                : < Button
                                    icon='tick-circle'
                                    intent='primary'
                                    text='Participar'
                                    onClick={ () => attendToEvent( eventPopup.event! ) }
                                    className='btn ml-auto'
                                />
                        }
                    </div>
                </>
                ) }
            </div>
        </Dialog >
    </>
} )

Events.displayName = 'Events'

const PupilEvents = ( { instructors, studios }: { instructors: IFullUser[], studios: IFullStudio[] } ) => (
    <WithAuth role='user'>
        <Events instructors={ instructors } studios={ studios } />
    </WithAuth>
)

export default PupilEvents

