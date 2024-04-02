import WithAuth from "@/(components)/WithAuth"
import api from "@/(lib)/axios"
import fullName from "@/(lib)/fullname"
import { end, formats, localizer, messages, start } from "@/(lib)/calendar"
import { IFullEvent, IFullUser } from "@/(types)/models"
import { Checkbox, Dialog, Divider, H1, Section } from "@blueprintjs/core"
import { useSession } from "next-auth/react"
import { useCallback, useEffect, useMemo, useState } from "react"
import { Calendar } from "react-big-calendar"
import useSWR from "swr"
import { getToken } from "next-auth/jwt"
import { GetServerSideProps } from "next"
import Loading from "@/(components)/Loading"

export const getServerSideProps = ( async ( context ) => {
    try {
        const token = await getToken( { req: context.req, secret: process.env.NEXTAUTH_SECRET } )
        const { data } = await api.server( context ).get<IFullEvent[]>( `/instructors/${ token?.id }/events` )
        return { props: { events: data } }
    } catch ( error: any ) {
        console.error( error.status, error.message )
        return { props: { events: [] } }
    }
} ) satisfies GetServerSideProps<{ events: IFullEvent[] }>

const InstructorScheduleComponent = ( { events = [] }: { events: IFullEvent[] } ) => {
    const { data: session } = useSession()
    const [ popupData, setPopupData ] = useState<{ show: boolean, event: IFullEvent }>( { show: false, event: {} as IFullEvent } )

    const { data: presenceList, isLoading, mutate: mutatePresenceList, } = useSWR<{ isPresent: boolean, userId: string, eventId: number }[]>( popupData?.event?.id ? `presenceList` : null, () => {
        const presLst = api.client.get( `/events/${ popupData?.event?.id }/presence` )
            .then( ( { data } ) => data )
        return presLst
    } )

    useEffect( () => {
        mutatePresenceList()
    }, [ mutatePresenceList, popupData.event.id ] )

    const instructorEvents = useMemo( () => {
        return events.map( evt => ( {
            ...evt,
            start: new Date( evt.start ),
            end: new Date( evt.end ),
            title: `${ evt.name } (${ evt.availableSpots } vagas)`
        } ) )
    }, [ events ] )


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
                className='bg-a2'
            >
                <div className="p-2">
                    { isLoading
                        ? ( <Loading size={ 120 } className="m-auto" /> )
                        : (
                            popupData.event?.eventAttendees?.length
                                ? (
                                    <div>
                                        { ( popupData.event?.eventAttendees as unknown as IFullUser[] ).map( ( { id, name, lastName } ) => (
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
                        ) }
                </div>
            </Dialog >
        </>
    )
}

const InstructorSchedule = ( { events = [] }: { events: IFullEvent[] } ) => {
    return (
        <WithAuth role='instructor'>
            <InstructorScheduleComponent events={ events } />
        </WithAuth>
    )
}

export default InstructorSchedule
