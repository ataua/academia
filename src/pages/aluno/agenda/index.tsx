import WithAuth from "@/(components)/WithAuth"
import api from "@/(lib)/axios"
import { end, localizer, messages, start } from "@/(lib)/calendar"
import { IFullEvent } from "@/(types)/models"
import { H1 } from "@blueprintjs/core"
import { useSession } from "next-auth/react"
import { useCallback } from "react"
import { Calendar } from "react-big-calendar"
import useSWR from "swr"

const UserScheduleComponent = () => {
    const { data: session } = useSession()
    const { data: userEvents, mutate } = useSWR<IFullEvent[]>( 'events', () => {
        const evts = api.client.get<IFullEvent[]>( `/users/${ session?.user.id }/events` )
            .then( ( { data } ) => data.map( evt => (
                {
                    ...evt,
                    start: new Date( evt.start ),
                    end: new Date( evt.end ),
                    title: evt.name
                }
            ) ) )
        return evts
    } )

    const handleCancelEvent = useCallback( ( event: IFullEvent ) => {
        api.client.delete( `/users/${ session?.user.id }/events/${ event.id }` )
            .then( () => mutate() )
    }, [ session?.user.id, mutate ] )

    return (
        <>
            <H1>Agenda</H1>
            <Calendar
                selectable={ false }
                onSelectEvent={ handleCancelEvent }
                resourceTitleAccessor={ event => ( event as IFullEvent ).title }
                resourceIdAccessor={ event => ( event as IFullEvent ).id }
                localizer={ localizer }
                events={ userEvents || [] }
                culture='pt-br'
                messages={ messages }
                defaultView="day"
                views={ [ 'day', 'week' ] }
                min={ start }
                max={ end }
                dayLayoutAlgorithm='no-overlap'
                step={ 30 }
                timeslots={ 1 }
                allDayAccessor={ () => false }
                showAllEvents={ false }
                className="w-full bg-white text-b1"
            />
        </>
    )
}

const UserSchedule = () => (
    <WithAuth role='user'>
        <UserScheduleComponent />
    </WithAuth>
)

export default UserSchedule
