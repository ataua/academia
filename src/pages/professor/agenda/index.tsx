import "@blueprintjs/select/lib/css/blueprint-select.css";
import WithAuth from "@/(components)/WithAuth"
import api from "@/(lib)/axios"
import fullName from "@/(lib)/fullname"
import { end, formats, localizer, messages, start } from "@/(lib)/calendar"
import { IFullEvent, IFullUser } from "@/(types)/models"
import { Button, Checkbox, Dialog, Divider, H1, MenuItem, Section } from "@blueprintjs/core"
import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { Calendar } from "react-big-calendar"
import useSWR from "swr"
import { GetServerSideProps } from "next"
import Loading from "@/(components)/Loading"
import { Suggest } from "@blueprintjs/select"
import { useSession } from "next-auth/react";
import { useToaster, danger } from "@/(context)/toasterctx";

type IUserData = {
    id: string
    name: string
}

export const getServerSideProps = ( async ( context ) => {
    try {
        const userReq = api.server( context ).get( `/users` )
        const [ { data: usersData } ] = await Promise.all( [ userReq ] )
        const users = usersData.map( ( user: IFullUser ) => ( { id: user.id, name: fullName( user.name, user.lastName ) } ) )
        return { props: { users } }
    } catch ( error: any ) {
        console.error( error.status, error.message )
        return { props: { users: [] } }
    }
} ) satisfies GetServerSideProps<{ users: IUserData[] }>

const InstructorScheduleComponent = ( { users = [] }: { users: IUserData[] } ) => {
    const { setToast } = useToaster()
    const { data: session } = useSession()
    const [ popupData, setPopupData ] = useState<{ show: boolean, event: IFullEvent }>( { show: false, event: {} as IFullEvent } )
    const { data: events, mutate: mutateEvents } = useSWR<IFullEvent[]>( 'events', () => api.client.get( `/instructors/${ session?.user?.id }/events` ).then( ( { data } ) => data ) )
    const { data: presenceList, isLoading, mutate: mutatePresenceList, } = useSWR<{ isPresent: boolean, userId: string, eventId: number }[]>( popupData?.event?.id ? `presenceList` : null, () => {
        const presLst = api.client.get( `/events/${ popupData?.event?.id }/presence` )
            .then( ( { data } ) => data )
        return presLst
    } )
    const [ searchQuery, setSearchQuery ] = useState( '' )
    const [ selectedAttendee, setSelectedAttendee ] = useState<IUserData>( { id: '', name: '' } )

    useEffect( () => {
        mutatePresenceList()
    }, [ mutatePresenceList, popupData.event.id ] )

    useEffect( () => {
        if ( popupData.show && popupData.event.id ) {
            const updatedEvent = events?.find( evt => evt.id === popupData.event.id )
            setPopupData( { show: true, event: updatedEvent as IFullEvent } )
        }
    }, [ events, popupData.event.id, popupData.show ] )

    const instructorEvents = useMemo( () => {
        return events?.map( evt => ( {
            ...evt,
            start: new Date( evt.start ),
            end: new Date( evt.end ),
            title: `${ evt.name } (${ evt.availableSpots } vagas)`
        } ) )
    }, [ events ] )

    const filteredUsers = useMemo( () => {
        if ( !searchQuery ) return users
        const queryList = searchQuery.toLowerCase().split( ' ' )
        const filtered = users.filter( user => queryList.every( term => user.name.toLowerCase().includes( term ) ) )
        return filtered
    }, [ searchQuery, users ] )

    const handleSelectAttendee = ( { id, name }: { id: string, name: string } ) => {
        setSelectedAttendee( { id, name } )
        setSearchQuery( name )
    }

    const addAttendee = useCallback( () => {
        if ( !selectedAttendee.id ) return
        try {
            api.client
                .post( `/users/${ selectedAttendee.id }/events/${ popupData.event.id }` )
                .then( () => {
                    mutatePresenceList()
                    mutateEvents()
                    setSelectedAttendee( { id: '', name: '' } )
                    setSearchQuery( '' )
                } )
        } catch ( error ) {
            setToast( danger( "Erro ao adicionar participante" ) )
        }
    }, [ mutateEvents, mutatePresenceList, popupData.event, selectedAttendee.id, setToast ] )

    const itemRenderer = useCallback( ( { id, name }: { id: string, name: string } ) => ( <MenuItem
        key={ id }
        text={ name }
        onClick={ () => handleSelectAttendee( { id, name } ) }
    /> ), [] )

    const handleSelectEvent = useCallback( ( evt: IFullEvent ) => {
        setPopupData( { show: true, event: evt } )
    }, [] )

    const handleUpdateIsPresent = useCallback( ( id: string ) => {
        api.client.patch( `/users/${ id }/events/${ popupData.event.id }` )
            .then( () => mutatePresenceList() )
    }, [ mutatePresenceList, popupData.event.id ] )

    const checkIsPresent = useCallback( ( id: string ) => {
        const attendee = presenceList?.find( ( { userId, eventId }: { userId: string, eventId: number } ) => userId === id && eventId === popupData.event.id )
        return !!attendee?.isPresent
    }, [ popupData.event.id, presenceList ] )

    const dayPropGetter = useCallback( ( day: any ) => ( {
        ...( day.getDay() === 0 && {
            className: '!w-0 !hidden'
        } ),
        ...( day.getDay() === 6 && {
            className: '!bg-yellow-50'
        } )
    } ), [] )

    const eventPropGetter = useCallback( ( { type, isAuthorized }: { type: string, isAuthorized: boolean } ) => (
        // Define estilos dos eventos
        {
            ...( type === 'meeting' && {
                className: '!bg-green-500'
            } ),
            ...( type === 'meeting' && !isAuthorized && {
                className: '!bg-yellow-600 !text-a1'
            } ),
        }
    ), [] )

    return (
        <>
            <H1>Agenda - Professor</H1>
            <Section
                title='Calendário'
                className='rounded-md mb-4'
            >
                <div className="w-full flex md:flex-row flex-col bg-white p-2 gap-2 justify-around">
                    <div className='flex flex-row gap-2'><div className="rounded-full bg-[#3174ad] w-[16px] h-[16px]"></div>Aula</div>
                    <div className='flex flex-row gap-2'><div className="rounded-full bg-green-500 w-[16px] h-[16px]"></div>Evento</div>
                    <div className='flex flex-row gap-2'><div className="rounded-full bg-a1 w-[16px] h-[16px]"></div>Evento não autorizado</div>
                </div>

                <Divider />

                <Calendar
                    selectable={ false }
                    onSelectEvent={ handleSelectEvent }
                    dayPropGetter={ dayPropGetter }
                    eventPropGetter={ eventPropGetter }
                    resourceTitleAccessor={ event => ( event as IFullEvent ).title }
                    resourceIdAccessor={ event => ( event as IFullEvent ).id }
                    events={ instructorEvents }
                    localizer={ localizer }
                    culture='pt-br'
                    messages={ messages }
                    defaultView="week"
                    views={ [ 'day', 'week' ] }
                    formats={ formats }
                    min={ start }
                    max={ end }
                    dayLayoutAlgorithm='no-overlap'
                    step={ 30 }
                    timeslots={ 1 }
                    allDayAccessor={ () => false }
                    showAllEvents={ true }
                    className="w-full bg-white text-b1"
                />
            </Section>

            <Dialog
                title={ popupData.event?.name }
                onClose={ () => setPopupData( { show: false, event: {} as IFullEvent } ) }
                isOpen={ popupData?.show }
                className='bg-a2 !top-[3rem]'
                style={ { top: '40px' } }
            >
                <div className="p-2">
                    { isLoading
                        ? ( <Loading size={ 120 } className="m-auto" /> )
                        : ( <>
                            <div className='flex flex-row gap-2'>
                                <Suggest
                                    activeItem={ selectedAttendee ?? null }
                                    fill={ true }
                                    items={ filteredUsers }
                                    key={ 'id' }
                                    itemRenderer={ itemRenderer }
                                    query={ searchQuery }
                                    onQueryChange={ setSearchQuery }
                                    onItemSelect={ handleSelectAttendee }
                                    resetOnQuery={ true }
                                    resetOnSelect={ true }
                                    inputProps={ { placeholder: 'Adicionar participante' } }
                                />
                                <Button
                                    text='Adicionar'
                                    intent='primary'
                                    onClick={ addAttendee }
                                    className='mb-2'
                                />
                            </div>
                            { popupData.event?.eventAttendees?.length
                                ? (
                                    <div>
                                        { ( popupData.event?.eventAttendees as unknown as IFullUser[] )
                                            // coloca em orde alfabética
                                            .sort( ( a, b ) => a.name.localeCompare( b.name ) )
                                            .map( ( { id, name, lastName } ) => (
                                                <Checkbox
                                                    key={ id }
                                                    checked={ checkIsPresent( id ) }
                                                    label={ fullName( name, lastName ) }
                                                    onChange={ () => handleUpdateIsPresent( id ) }
                                                />
                                            ) ) }
                                    </div>
                                )
                                : (
                                    <div>
                                        <p>Não há alunos cadastrados para esse evento</p>
                                    </div>
                                )
                            }
                        </> )
                    }
                </div>
            </Dialog >
        </>
    )
}

const InstructorSchedule = ( { users = [] }: { users: IUserData[] } ) => {
    return (
        <WithAuth role='instructor'>
            <InstructorScheduleComponent users={ users } />
        </WithAuth>
    )
}

export default InstructorSchedule
