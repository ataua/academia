import 'react-big-calendar/lib/css/react-big-calendar.css';
import 'react-big-calendar/lib/addons/dragAndDrop/styles.css';
import WithAuth from "@/(components)/WithAuth"
import type { GetServerSideProps } from 'next'
import { Button, Divider, H1, H3, H4, H5, Section } from "@blueprintjs/core"
import { RiAdminFill } from 'react-icons/ri';
import { IEvent, IFullEvent, IFullStudio, IFullUser } from '@/(types)/models';
import { SyntheticEvent, useCallback, useMemo, useState } from 'react';
import { Calendar } from 'react-big-calendar';
import api from '@/(lib)/axios';
import { end, formats, localizer, messages, start } from '@/(lib)/calendar';
import useSWR from 'swr';
import { useSession } from 'next-auth/react';
import { useToaster } from '@/(context)/toasterctx';
import fullName from '@/(lib)/fullname';

export const getServerSideProps = ( async ( context ) => {

    const instructorsReq = api.server( context )
        .get( `/instructors` )
    const studiosReq = api.server( context )
        .get( `/studios` )

    const [ instructors, studios ] = await Promise.all( [ instructorsReq, studiosReq ] ).then( ( [ instructors, studios ] ) => [ instructors.data, studios.data ] )
    return { props: { instructors, studios } }
} ) satisfies GetServerSideProps<{ instructors: IFullUser[], studios: IFullStudio[] }>

const Events = ( { instructors, studios }: { instructors: IFullUser[], studios: IFullStudio[] } ) => {
    const { data: session } = useSession()
    const { setToast } = useToaster()
    const [ selectedInstructor, setSelectedInstructor ] = useState<IFullUser | undefined>( undefined )
    const [ selectedStudio, setSelectedStudio ] = useState<IFullStudio | undefined>( undefined )

    const { data: userEvents, mutate: mutateUserEvents } = useSWR<IFullEvent[]>( 'userEvents',
        () => api.client.get( `/users/${ session?.user.id }/events` )
            .then( ( { data } ) => data
                .filter( ( evt: IFullEvent ) => new Date( evt.start ) > new Date() )
                .map( ( evt: IFullEvent ) => ( {
                    ...evt,
                    start: new Date( evt.start ),
                    end: new Date( evt.end ),
                    title: `${ evt.name } - ${ fullName( evt.instructor?.name, evt.instructor?.lastName ) } (${ evt.availableSpots } vagas)`,
                    allDay: false
                } ) ) )
        , { fallbackData: [] }
    )

    const mainUserEvents = useMemo( () => userEvents?.filter( evt => evt.type === 'meeting' ), [ userEvents ] )
    const backgroundEvents = useMemo( () => userEvents?.filter( evt => evt.type === 'class' ), [ userEvents ] )

    const handleSelectEvent = useCallback( ( event: IFullEvent, e: SyntheticEvent<HTMLElement, Event> ): void => {
        e.preventDefault()
        e.stopPropagation()
        if ( userEvents?.find( evt => evt.id === event.id ) ) {
            api.client.delete( `/users/${ session?.user.id }/events/${ event.id }` )
                .then( ( { status } ) => {
                    if ( status === 200 || status === 204 ) {
                        mutateUserEvents()
                    } else {
                        setToast( {
                            message: 'Erro ao cancelar evento',
                            intent: 'danger',
                            icon: 'error',
                            key: Date.now()
                        } )
                    }
                } )
                .catch( error => {
                    setToast( {
                        message: 'Erro ao cancelar evento',
                        intent: 'danger',
                        icon: 'error',
                        key: Date.now()
                    } )
                    console.log( error )
                } )
        } else {
            api.client.post( `/users/${ session?.user.id }/events/${ event.id }` )
                .then( ( { status } ) => {
                    if ( status === 200 || status === 201 ) {
                        mutateUserEvents()
                    } else {
                        setToast( {
                            message: 'Erro ao agendar evento',
                            intent: 'danger',
                            icon: 'error',
                            key: Date.now()
                        } )
                    }
                } )
                .catch( error => {
                    setToast( {
                        message: 'Erro ao agendar evento',
                        intent: 'danger',
                        icon: 'error',
                        key: Date.now()
                    } )
                    console.log( error )
                } )
        }
    }, [ mutateUserEvents, session?.user.id, setToast, userEvents ] )

    const eventPropGetter = useCallback( ( { id }: any ) => (
        // Define estilos dos eventos
        {
            // eventos do usuário atual
            ...( !!mainUserEvents?.find( evt => evt.id === id ) && {
                className: '!bg-green-500'
            } ),
            // aulas do usuário atual
            ...( !!mainUserEvents?.find( evt => evt.type === 'class' ) && {
                className: '!bg-violet-400'
            } ),
        }
    ), [ mainUserEvents ] )

    const events = useMemo(
        () => selectedInstructor?.instructorEvents?.filter( ( evt: IFullEvent ) => new Date( evt.start ) > new Date() )
            .filter( evt => evt.type === 'meeting' && evt.id !== userEvents?.find( userEvt => userEvt.id === evt.id )?.id )
            .map( evt => ( {
                ...evt,
                start: new Date( evt.start ),
                end: new Date( evt.end ),
                title: `${ evt.name } - ${ fullName( selectedInstructor?.name, selectedInstructor?.lastName ) } (${ evt.availableSpots } vagas)`,
                allDay: false
            } ) )
            .filter( evt => {
                return selectedStudio?.id ? evt.roomId === ( selectedStudio?.rooms?.find( room => room.id === evt.roomId )?.id ) : true
            } )
        , [ selectedInstructor?.instructorEvents, selectedInstructor?.lastName, selectedInstructor?.name, selectedStudio?.id, selectedStudio?.rooms, userEvents ]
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
        ...( day.getDay() === 0 && {
            className: '!w-0 !hidden'
        } ),
        ...( day.getDay() === 6 && {
            className: '!bg-yellow-50'
        } )
    } ), [] )

    return <>
        <H1>Eventos</H1>

        <Section
            title='Agendar evento'
            icon={ <RiAdminFill size={ 25 } /> }
            className='w-full mb-4 rounded-md'
        >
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
        </Section>

        <Section title='Calendário' className='rounded-md'>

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
                    { selectedInstructor
                        ? <Calendar
                            selectable={ false }
                            onSelectEvent={ handleSelectEvent }
                            resourceTitleAccessor={ event => ( event as IFullEvent ).title }
                            resourceIdAccessor={ event => ( event as IEvent ).id }
                            localizer={ localizer }
                            events={ [ ...events as IFullEvent[], ...mainUserEvents as IFullEvent[] ] }
                            backgroundEvents={ backgroundEvents }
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
                        : <p className='p-4 text-center'>Selecione um instrutor</p>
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

