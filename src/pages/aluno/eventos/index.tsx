import 'react-big-calendar/lib/css/react-big-calendar.css';
import 'react-big-calendar/lib/addons/dragAndDrop/styles.css';
import WithAuth from "@/(components)/WithAuth"
import type { GetServerSideProps } from 'next'
import { Button, Divider, H1, H5, IconName, Intent, Section } from "@blueprintjs/core"
import { RiAdminFill } from 'react-icons/ri';
import { IEvent, IFullEvent, IFullStudio, IFullUser } from '@/(types)/models';
import { useCallback, useMemo, useState } from 'react';
import { Calendar } from 'react-big-calendar';
import api from '@/(lib)/axios';
import { end, formats, localizer, messages, start } from '@/(lib)/calendar';
import useSWR from 'swr';
import { useSession } from 'next-auth/react';
import { useToaster } from '@/(context)/toasterctx';
import fullName from '@/(lib)/fullname';

export const getServerSideProps = ( async ( context ) => {
    const [ instructors, studios ] = await Promise.all( [
        api.server( context ).get( `/instructors` ),
        api.server( context ).get( `/studios` )
    ] )
        .then( ( [ instructors, studios ] ) => [
            instructors.data, studios.data
        ] )
    return { props: { instructors, studios } }
} ) satisfies GetServerSideProps<{ instructors: IFullUser[], studios: IFullStudio[] }>

const errorMsg = ( message: string ) => ( {
    message,
    intent: 'danger' as unknown as Intent,
    icon: 'error' as IconName,
    key: Date.now()
} )

const Events = ( { instructors, studios }: { instructors: IFullUser[], studios: IFullStudio[] } ) => {
    const { data: session } = useSession()
    const { setToast } = useToaster()
    const [ selectedInstructor, setSelectedInstructor ] = useState<IFullUser | undefined>( undefined )
    const [ selectedStudio, setSelectedStudio ] = useState<IFullStudio | undefined>( undefined )

    const { data, mutate } = useSWR<[ IFullEvent[], IFullEvent[] ]>( 'userEvents', async () => {
        const userEventsReq = api.client.get( `/users/${ session?.user.id }/events` )
        const mainEventsReq = api.client.get( `/events?type=meeting&isAuthorized=true` )
        const [ userEvents, mainEvents ] = await Promise.all( [ userEventsReq, mainEventsReq ] );
        return [
            userEvents.data
                .filter( ( evt: IFullEvent ) => new Date( evt.start ) > new Date() && evt.type === 'meeting' )
                .map( ( evt_1: IFullEvent ) => ( {
                    ...evt_1,
                    start: new Date( evt_1.start ),
                    end: new Date( evt_1.end ),
                    title: `${ evt_1.name } - ${ fullName( evt_1.instructor?.name, evt_1.instructor?.lastName ) } (${ evt_1.availableSpots } vagas)`,
                    allDay: false
                } ) ),
            mainEvents.data
                .filter( ( evt_2: IFullEvent ) => new Date( evt_2.start ) > new Date() && evt_2.type === 'meeting' )
                .map( ( evt_3: IFullEvent ) => ( {
                    ...evt_3,
                    start: new Date( evt_3.start ),
                    end: new Date( evt_3.end ),
                    title: `${ evt_3.name } - ${ fullName( evt_3.instructor?.name, evt_3.instructor?.lastName ) } (${ evt_3.availableSpots } vagas)`,
                    allDay: false
                } ) )
        ];
    }, {
        fallbackData: [ [], [] ]
    } )

    const [ userEvents, mainEvents ] = data || [ [], [] ]

    const toggleAttendToEvent = useCallback( ( event: IFullEvent ): void => {
        if ( userEvents.find( ( evt: IFullEvent ) => evt.id === event.id ) ) {
            api.client.delete( `/users/${ session?.user.id }/events/${ event.id }` )
                .then( ( { status, data } ) => {
                    if ( status === 200 || status === 204 ) {
                        mutate()
                    } else {
                        setToast( errorMsg( 'Erro ao cancelar evento' ) )
                        console.log( data )
                    }
                } )
                .catch( error => {
                    setToast( errorMsg( 'Erro ao cancelar evento' ) )
                    console.log( error )
                } )
        } else {
            api.client.post( `/users/${ session?.user.id }/events/${ event.id }` )
                .then( ( { status, data } ) => {
                    if ( status === 200 || status === 201 ) {
                        mutate()
                    } else {
                        setToast( errorMsg( 'Erro ao agendar evento' ) )
                        console.log( data )
                    }
                } )
                .catch( error => {
                    setToast( errorMsg( 'Erro ao agendar evento' ) )
                    console.log( error )
                } )
        }
    }, [ mutate, session?.user.id, setToast, userEvents ] )

    const handleSelectEvent = useCallback( ( event: IFullEvent ): void => {
        toggleAttendToEvent( event )
    }, [ toggleAttendToEvent ] )

    const eventPropGetter = useCallback( ( { id }: any ) => (
        {
            ...( !!userEvents?.find( evt => evt.id === id ) && {
                className: '!bg-green-500'
            } ),
        }
    ), [ userEvents ] )

    const events = useMemo( () => {
        let filtered = mainEvents
        if ( selectedStudio?.id ) {
            filtered = filtered?.filter( evt => evt.roomId === ( selectedStudio?.rooms?.find( room => room.id === evt.roomId )?.id ) )
        }
        if ( selectedInstructor?.id ) {
            filtered = filtered?.filter( evt => evt.instructorId === selectedInstructor.id )
        }
        return filtered
    },
        [ mainEvents, selectedInstructor?.id, selectedStudio?.id, selectedStudio?.rooms ]
    )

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
        <H1>Agendar Eventos</H1>

        <Section
            title='Filtros'
            icon={ <RiAdminFill size={ 25 } /> }
            className='w-full mb-4 rounded-md'
        >

            <div className='flex flex-col p-4 m-4 gap-2 rounded-md border border-gray-300 bp5-elevation-2' >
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

            <div className='flex flex-col p-4 m-4 gap-2 rounded-md border border-gray-300 bp5-elevation-2' >
                <div className='w-full flex flex-col'>
                    <H5 className='w-full'>Instrutor</H5>
                    <div
                        className="flex gap-2 flex-wrap"
                    >
                        { instructors?.map( ( { id, name, lastName } ) => (
                            <Button
                                key={ id }
                                className='btn'
                                intent={ selectedInstructor?.id === id ? 'primary' : undefined }
                                text={ `${ name } ${ lastName }` }
                                type='button'
                                onClick={ () => handleSelectInstructor( id ) }
                            />
                        ) ) }
                    </div>
                </div>
            </div>
        </Section>

        <Section title='Lista de Eventos' collapsible collapseProps={ { defaultIsOpen: true } } className='w-full mb-4 rounded-md' >
            <div className='px-4 w-full flex flex-col sm:flex-row gap-2 content-center p-2'>
                { events?.map( evt => {
                    let intent = 'primary'
                    if ( !!userEvents?.find( userEvt => userEvt.id === evt.id ) ) {
                        intent = 'success'
                    }
                    return <Button
                        intent={ intent as Intent }
                        title={ evt.title }
                        key={ evt.id }
                        text={ evt.title }
                        className='btn w-full'
                        onClick={ () => handleSelectEvent( evt ) }
                    />

                } ) }
            </div>
        </Section>

        <Section title='Calendário' collapsible collapseProps={ { defaultIsOpen: true } } className='rounded-md mb-4'>

            <div className='px-4 w-full flex flex-col sm:flex-row gap-2 content-center justify-between'>
                <span className='flex flex-row flex-nowrap gap-2'>
                    <div className="w-4 h-4 bg-[#3174ad] rounded-full"></div>
                    <span>horários disponíveis</span>
                </span>
                <span className='flex flex-row flex-nowrap gap-2'>
                    <div className="w-4 h-4 bg-violet-400 rounded-full sm:ml-4"></div>
                    <span>Aulas agendadas</span>
                </span>
                <span className='flex flex-row flex-nowrap gap-2'>
                    <div className="w-4 h-4 bg-green-500 rounded-full sm:ml-4"></div>
                    <span>Eventos agendados</span>
                </span>
                <span></span>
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
                            events={ events }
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

    </>
}

const PupilEvents = ( { instructors, studios }: { instructors: IFullUser[], studios: IFullStudio[] } ) => (
    <WithAuth role='user'>
        <Events instructors={ instructors } studios={ studios } />
    </WithAuth>
)

export default PupilEvents

