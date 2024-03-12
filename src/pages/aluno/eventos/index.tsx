import 'react-big-calendar/lib/css/react-big-calendar.css';
import 'react-big-calendar/lib/addons/dragAndDrop/styles.css';
import WithAuth from "@/(components)/WithAuth"
import type { GetServerSideProps } from 'next'
import { Button, Card, Dialog, Divider, H1, H2, H5, Intent, Section } from "@blueprintjs/core"
import { RiAdminFill } from 'react-icons/ri';
import { IEvent, IFullEvent, IFullStudio, IFullUser } from '@/(types)/models';
import { memo, useCallback, useEffect, useMemo, useState } from 'react';
import { Calendar } from 'react-big-calendar';
import api from '@/(lib)/axios';
import { end, formats, localizer, messages, start } from '@/(lib)/calendar';
import useSWR from 'swr';
import { useSession } from 'next-auth/react';
import { useToaster, danger } from '@/(context)/toasterctx';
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

const ButtonItem = memo( ( { intent, evt, onClick, shouldUpdate }: { intent: Intent, evt: IFullEvent, onClick: () => void, shouldUpdate: boolean } ) => (
    <Card
        compact={ true }
        title={ evt.title }
        onClick={ onClick }
        className={ `flex flex-row gap-4 flex-wrap font-bold w-full cursor-pointer ${ intent === 'success' ? '!bg-green-500' : '!bg-[#3174ad]' }` }
    >
        <span className={ `rounded-md py-1 px-2 !bg-white !text-black` }>{ `${ evt.start.toLocaleString().substring( 0, 17 ) } - ${ evt.end.toLocaleTimeString().substring( 0, 5 ) } ` }</span>
        <span className='!text-white'>{ `${ fullName( evt.instructor?.name, evt.instructor?.lastName ) } - ${ evt.name }` }</span>
    </Card >
), ( prevProps, nextProps ) => prevProps.shouldUpdate === nextProps.shouldUpdate
);

ButtonItem.displayName = 'ButtonItem';

const Events = ( { instructors, studios }: { instructors: IFullUser[], studios: IFullStudio[] } ) => {
    const { data: session } = useSession()
    const [ eventPopup, setEventPopup ] = useState( { show: false, event: undefined as IFullEvent | undefined } )
    const { setToast } = useToaster()
    const [ selectedInstructor, setSelectedInstructor ] = useState<IFullUser | undefined>( undefined )
    const [ selectedStudio, setSelectedStudio ] = useState<IFullStudio | undefined>( undefined )
    const { data: userEvents, mutate: mutateUserEvents } = useSWR<IFullEvent[]>(
        'userEvents',
        async () => {
            const { data } = await api.client.get( `/users/${ session?.user.id }/events` )
            return data.map( ( evt: IFullEvent ) => ( {
                ...evt,
                start: new Date( evt.start ),
                end: new Date( evt.end ),
                title: `Sala: ${ selectedStudio?.rooms?.find( room => room.id === evt.roomId )?.name } - ${ evt.name } - ${ fullName( evt.instructor?.name, evt.instructor?.lastName ) } (${ evt.availableSpots } vagas)`,
                allDay: false
            } ) )
        },
        { fallbackData: [] }
    )

    const { data: events, mutate: mutateMainEvents } = useSWR<IFullEvent[]>(
        'mainEvents',
        async () => {
            const { data } = await api.client.get( `/events?type=meeting&isAuthorized=true` )
            return data.map( ( evt: IFullEvent ) => ( {
                ...evt,
                start: new Date( evt.start ),
                end: new Date( evt.end ),
                title: `${ evt.name } - ${ fullName( evt.instructor?.name, evt.instructor?.lastName ) } (${ evt.availableSpots } vagas)`,
                allDay: false
            } ) )
        },
        { fallbackData: [] }
    )

    const mainEvents = useMemo( () => {
        if ( !events ) return []; // Retorna um array vazio se events for undefined

        return events.filter( ev => {
            // Verifica se selectedStudio e selectedInstructor são undefined
            const isStudioMatch = !selectedStudio || selectedStudio?.rooms?.some( room => room.id === ev.roomId );
            const isInstructorMatch = !selectedInstructor || ev.instructorId === selectedInstructor.id;

            // Retorna true se ambos os filtros forem verdadeiros ou se selectedStudio/selectedInstructor forem undefined
            return isStudioMatch && isInstructorMatch;
        } );
    }, [ events, selectedStudio, selectedInstructor ] );

    const toggleAttendToEvent = useCallback( ( event: IFullEvent ): void => {
        if ( userEvents?.find( ( evt: IFullEvent ) => evt.id === event.id ) ) {
            api.client.delete( `/users/${ session?.user.id }/events/${ event.id }` )
                .then( ( { status, data } ) => {
                    if ( status === 200 || status === 204 ) {
                        setEventPopup( { show: false, event: undefined } )
                        mutateUserEvents()
                        mutateMainEvents()
                    } else {
                        setToast( danger( 'Erro ao cancelar evento' ) )
                        console.log( data )
                    }
                } )
                .catch( error => {
                    setToast( danger( 'Erro ao cancelar evento' ) )
                    console.log( error )
                } )
        } else {
            api.client.post( `/users/${ session?.user.id }/events/${ event.id }` )
                .then( ( { status, data } ) => {
                    if ( status === 200 || status === 201 ) {
                        setEventPopup( { show: false, event: undefined } )
                        mutateUserEvents()
                        mutateMainEvents()
                    } else {
                        setToast( danger( 'Erro ao agendar evento' ) )
                        console.log( data )
                    }
                } )
                .catch( error => {
                    setToast( danger( 'Erro ao agendar evento' ) )
                    console.log( error )
                } )
        }
    }, [ mutateMainEvents, mutateUserEvents, session?.user.id, setToast, userEvents ] )

    const handleSelectEvent = useCallback( ( event: IFullEvent ): void => setEventPopup( { show: true, event } ), [ setEventPopup ] )

    const eventPropGetter = useCallback( ( { id }: any ) => (
        {
            ...( !!userEvents?.find( evt => evt.id === id ) && {
                className: '!bg-green-500'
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
            <div className='px-4 w-full flex flex-col gap-2 content-center p-2'>
                { !!mainEvents?.length
                    ? mainEvents?.map( evt => {
                        let intent = 'primary'
                        if ( !!userEvents?.find( userEvt => userEvt.id === evt.id ) ) {
                            intent = 'success'
                        }
                        const shouldUpdate: boolean = !!userEvents?.find( userEvt => userEvt.id === evt.id )
                        return <ButtonItem
                            intent={ intent as Intent }
                            evt={ evt }
                            key={ evt.id }
                            onClick={ () => handleSelectEvent( evt as IFullEvent ) }
                            shouldUpdate={ shouldUpdate }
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
                    <span>horários disponíveis</span>
                </span>
                {/* <span className='flex flex-row flex-nowrap gap-2'>
                    <div className="w-4 h-4 bg-violet-400 rounded-full sm:ml-4"></div>
                    <span>Aulas agendadas</span>
                </span> */}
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
                                    onClick={ () => toggleAttendToEvent( eventPopup.event! ) }
                                    className='btn ml-auto'
                                />
                                : < Button
                                    icon='tick-circle'
                                    intent='primary'
                                    text='Participar'
                                    onClick={ () => toggleAttendToEvent( eventPopup.event! ) }
                                    className='btn ml-auto'
                                />
                        }
                    </div>
                </>
                ) }
            </div>
        </Dialog >
    </>
}

const PupilEvents = ( { instructors, studios }: { instructors: IFullUser[], studios: IFullStudio[] } ) => (
    <WithAuth role='user'>
        <Events instructors={ instructors } studios={ studios } />
    </WithAuth>
)

export default PupilEvents

