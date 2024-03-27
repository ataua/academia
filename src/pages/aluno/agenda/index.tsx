import WithAuth from "@/(components)/WithAuth"
import api from "@/(lib)/axios"
import { end, formats, localizer, messages, start } from "@/(lib)/calendar"
import fullName from "@/(lib)/fullname"
import { IFullEvent } from "@/(types)/models"
import { Button, Dialog, Divider, H1, H2, Section } from "@blueprintjs/core"
import { useSession } from "next-auth/react"
import { useCallback, useState } from "react"
import { Calendar } from "react-big-calendar"
import { MdCancel } from "react-icons/md"
import useSWR from "swr"

const UserScheduleComponent = () => {
    const { data: session } = useSession()
    const { data: userEvents, mutate } = useSWR<IFullEvent[]>( 'events', () => {
        const evts = api.client.get<IFullEvent[]>( `/users/${ session?.user.id }/events` )
            .then( ( { data } ) => data
                .filter( ( evt: IFullEvent ) => new Date( evt.start ) > new Date() )
                .map( evt => (
                    {
                        ...evt,
                        start: new Date( evt.start ),
                        end: new Date( evt.end ),
                        title: `${ evt.name } (${ evt.availableSpots } vagas)`
                    }
                ) ) )
        return evts
    } )
    const [ eventPopup, setEventPopup ] = useState<{ show: boolean, event: IFullEvent | undefined }>( { show: false, event: undefined } )

    const handleCancelEvent = useCallback( ( event: IFullEvent ) => {
        api.client.delete( `/users/${ session?.user.id }/events/${ event.id }` )
            .then( () => mutate() )
    }, [ session?.user.id, mutate ] )

    const handleShowEvent = ( ( evt: IFullEvent ) => {
        setEventPopup( { show: true, event: evt } )
    } )

    const eventPropGetter = useCallback( ( { type }: any ) => (
        // Define estilos dos eventos
        {
            // eventos
            ...( type === 'event' && {
                className: '!bg-green-500'
            } ),
        }
    ), [] )

    const dayPropGetter = useCallback( ( day: any ) => ( {
        ...( day.getDay() === 0 && {
            className: '!w-0 !hidden'
        } ),
        ...( day.getDay() === 6 && {
            className: '!bg-yellow-50'
        } )
    } ), [] )

    return (
        <>
            <H1>Agenda</H1>
            <Section title='Agenda' className='rounded-md'>
                <div className='px-4 w-full flex flex-col sm:flex-row gap-2 content-center justify-between'>
                    <span className='flex flex-row flex-nowrap gap-2'>
                        * Clique no evento para ver os detalhes
                    </span>
                    <span></span>
                </div>

                <Divider />

                <Calendar
                    selectable={ false }
                    onSelectEvent={ handleShowEvent }
                    resourceTitleAccessor={ event => ( event as IFullEvent ).title }
                    resourceIdAccessor={ event => ( event as IFullEvent ).id } eventPropGetter={ eventPropGetter }
                    dayPropGetter={ dayPropGetter }
                    localizer={ localizer }
                    events={ userEvents || [] }
                    culture='pt-br'
                    messages={ messages }
                    defaultView="week"
                    views={ [ 'week', 'day' ] }
                    formats={ formats }
                    min={ start }
                    max={ end }
                    dayLayoutAlgorithm='no-overlap'
                    step={ 30 }
                    timeslots={ 1 }
                    allDayAccessor={ () => false }
                    showAllEvents={ false }
                    className="w-full bg-white text-b1"
                />
            </Section>

            <Dialog
                isOpen={ eventPopup.show }
                onClose={ () => setEventPopup(
                    { show: false, event: undefined } )
                }
                className='w-[30rem] p-4 rounded-md'
            >
                <H1>{ eventPopup.event?.name }</H1>
                {/* @ts-ignore */ }
                { eventPopup.event?.instructor && <H2>Professor: { fullName( eventPopup.event?.instructor?.name, eventPopup.event?.instructor?.lastName ) }</H2> }
                <p>{ eventPopup.event?.description }</p>
                <p className='flex flex-row'>Data: &nbsp;<span className="text-b1">
                    { eventPopup.event?.start.getDate() } /
                    { eventPopup.event?.start.toLocaleString( 'pt-BR', { month: 'long' } ) } /
                    { eventPopup.event?.start.getFullYear() }
                </span></p>
                <p className='flex flex-row'>Horário:&nbsp; <span className="text-b1">{ eventPopup.event?.start.toLocaleString( 'pt-BR', { hour: '2-digit', minute: '2-digit' } ) } - { eventPopup.event?.end.toLocaleString( 'pt-BR', { hour: '2-digit', minute: '2-digit' } ) }</span></p>
                {/* @ts-ignore */ }
                { eventPopup.event?.room && <p className='flex flex-row'>Local:&nbsp; <span className="text-b1">{ eventPopup.event?.room?.studio?.name } - { eventPopup.event?.room?.name }</span></p> }
                <Button
                    text="Cancelar participação"
                    onClick={ () => handleCancelEvent( eventPopup.event! ) }
                    icon={ <MdCancel /> }
                    intent='danger'
                    className='btn w-fit m-auto'

                />
            </Dialog >
        </>
    )
}

const UserSchedule = () => (
    <WithAuth role='user'>
        <UserScheduleComponent />
    </WithAuth>
)

export default UserSchedule
