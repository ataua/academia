import 'react-big-calendar/lib/css/react-big-calendar.css';
import 'react-big-calendar/lib/addons/dragAndDrop/styles.css';
import WithAuth from "@/(components)/WithAuth";
import type { GetServerSideProps } from 'next';
import { IEvent, IFullEvent, IFullRoom, IFullStudio } from "@/(types)/models";
import {
    H1,
    Section,
    Button,
    Divider,
    Dialog,
    H2,
} from "@blueprintjs/core";
import { useToaster } from "@/(context)/toasterctx";
import { SyntheticEvent, useCallback, useMemo, useRef, useState } from "react";
import { end, formats, localizer, messages, start } from "@/(lib)/calendar";
import { useSession } from "next-auth/react";
import api from "@/(lib)/axios";
import useSWR from 'swr';
import { Calendar } from 'react-big-calendar';
import { FaHouseChimneyWindow } from 'react-icons/fa6';
import fullName from '@/(lib)/fullname';

export const getServerSideProps = (async (context) => {
    try {
        const studios = await api.server(context)
            .get(`/studios`)
            .then(({ data }) => data)
        const rooms: IFullRoom[] = []
        studios.forEach((st: IFullStudio) => {
            st?.rooms?.forEach(stRoom => {
                if (!rooms.some(r => r.id === stRoom.id))
                    rooms.push(stRoom)
            })
        })
        return { props: { studios, rooms } }
    } catch (error: any) {
        console.error(error.status, error.message)
        return { props: { studios: [], rooms: [] } }
    }
}) satisfies GetServerSideProps<{ studios: IFullStudio[], rooms: IFullRoom[] }>

const CheckRoomsComponent = ({ studios, rooms }: { studios: IFullStudio[], rooms: IFullRoom[] }) => {
    const { data: session } = useSession()
    const { setToast } = useToaster()
    const [selectedRoom, setSelectedRoom] = useState<IFullRoom | undefined>(undefined)
    const [selectedStudio, setSelectedStudio] = useState<IFullStudio | undefined>(undefined)
    const { data: events, mutate } = useSWR<IFullEvent[]>('events',
        () => api.client.get('/events')
            .then(({ data }) => data
                .map((evt: IFullEvent) => ({
                    ...evt,
                    start: new Date(evt.start),
                    end: new Date(evt.end),
                    title: `${evt.name} - ${fullName(evt.instructor!.name, evt.instructor!.lastName)}`,
                    allDay: false
                })))
        , { fallbackData: [] }
    )

    const userEvents = [] = useMemo(
        () => {
            return events?.filter(evt => evt.roomId === selectedRoom?.id) || []
        },
        [events, selectedRoom?.id, session?.user?.id]
    )

    const dayPropGetter = useCallback((day: any) => ({
        ...(day.getDay() === 0 && {
            className: '!w-0 !hidden'
        }),
        ...(day.getDay() === 6 && {
            className: '!bg-yellow-50'
        })
    }), [])

    return <>
        <H1>Reservar Sala</H1>

        <Section
            title='Local'
            icon={<FaHouseChimneyWindow size={25} />}
            className='w-full mb-4 rounded-md text-b1'
        >
            <div className='flex flex-col p-4 m-4 gap-2 rounded-md border border-gray-300 bp5-elevation-2 bg-indigo-100 text-b1' >

                <div className='w-full flex flex-col gap-2'>
                    <h5 className='w-full'>Estúdio</h5>
                    <div
                        className="flex flex-wrap gap-2"
                    >
                        {studios.map(({ id, name }) => (
                            <Button
                                key={id}
                                className='btn'
                                intent={selectedStudio?.id === id ? 'primary' : undefined}
                                text={name}
                                type='button'
                                onClick={() => {
                                    setSelectedStudio(studios.find(studio => studio.id === id))
                                    if (selectedStudio?.id !== id) setSelectedRoom(undefined)
                                }}
                            />
                        ))}
                    </div>
                </div>

                <div className='w-full flex flex-col gap-2'>
                    <h5 className='w-full'>Sala</h5>
                    <div
                        className="flex gap-2 flex-wrap"
                    >
                        {selectedStudio
                            ? selectedStudio?.rooms?.map(({ id, name }) => (
                                <Button
                                    key={id}
                                    className='btn'
                                    onClick={() => setSelectedRoom(selectedStudio?.rooms?.find(room => room.id === id))}
                                    text={name}
                                    intent={selectedRoom?.id === id ? 'primary' : undefined}
                                    type='button'
                                />
                            ))
                            : <div><p className='text-red-600'>Favor escolher um estúdio.</p></div>
                        }
                    </div>
                </div>

            </div>
        </Section>

        <Section title='Calendário' className='rounded-md'>
            <div className='w-full flex flex-row gap-6 content-center'>
                <div className='w-full flex flex-row gap-6 content-center'>
                    {selectedRoom
                        ? <Calendar
                            selectable={false}
                            resourceTitleAccessor={event => (event as IFullEvent).title}
                            resourceIdAccessor={event => (event as IEvent).id}
                            localizer={localizer}
                            events={userEvents}
                            culture='pt-br'
                            dayPropGetter={dayPropGetter}
                            messages={messages}
                            defaultView="week"
                            views={['week']}
                            formats={formats}
                            min={start}
                            dayLayoutAlgorithm='no-overlap'
                            max={end}
                            step={15}
                            timeslots={2}
                            allDayAccessor={() => false}
                            showAllEvents={true}
                            className="w-full"
                        />
                        : <p className='p-4 text-center text-red-600'>Selecione uma sala</p>
                    }
                </div>
            </div>
        </Section>

    </>
}

const CheckRooms = ({ studios, rooms }: { studios: IFullStudio[], rooms: IFullRoom[] }) => (
    <WithAuth role='instructor'>
        <CheckRoomsComponent studios={studios} rooms={rooms} />
    </WithAuth>
)

export default CheckRooms
