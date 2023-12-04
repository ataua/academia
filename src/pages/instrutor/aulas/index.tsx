import Loading from "@/(components)/Loading"
import WithAuth from "@/(components)/WithAuth"
import axios from "axios"
import useSWR from "swr"
import type { GetServerSideProps } from 'next'
import { useUser } from "@/(context)/userctx"
import { IFullEvent, IFullRoom, IFullStudio } from "@/(types)/models"
import {
    H1,
    Section,
    Button,
} from "@blueprintjs/core"
import { useToaster } from "@/(context)/toasterctx"
import { RiAdminFill } from "react-icons/ri"
import { useCallback, useMemo, useState } from "react"
import { Calendar } from 'react-big-calendar';
import { end, localizer, messages, start, tomorrow } from "@/(lib)/calendar"
import 'react-big-calendar/lib/css/react-big-calendar.css';

interface IError {
    name: string;
    description: string;
    roomId: number;
    availableSpots: number;
}

export const getServerSideProps = ( async ( context ) => {

    const response = await axios.get(
        `${ process.env.NEXT_PUBLIC_API_URL }/studios`,
    )

    // const studios: IFullStudio[] = response.data
    const studios: IFullStudio[] = [
        {
            id: 1,
            name: "Casa de Elo",
            address: '',
            phone: '',
            adminId: '',
            email: '',
            rooms: [
                {
                    id: 1,
                    name: "Sala 1",
                    capacity: 16,
                    studioId: 1,
                },
                {
                    id: 2,
                    name: "Sala 2",
                    capacity: 28,
                    studioId: 1,
                }
            ]
        }, {
            id: 2,
            name: "Yoga Mudras",
            address: '',
            phone: '',
            adminId: '',
            email: '',
            rooms: [
                {
                    id: 3,
                    name: "Sala 3",
                    capacity: 21,
                    studioId: 2,
                },
                {
                    id: 4,
                    name: "Sala 4",
                    capacity: 19,
                    studioId: 2,
                }
            ]
        }
    ]

    return {
        props: { studios }
    }
} ) satisfies GetServerSideProps<{ studios: IFullStudio[] }>

const testEventsList = [
    {
        id: 0,
        start: new Date( new Date( start ).setHours( 10, 15, 0 ) ), // hoje, 10:15:00 AM
        end: new Date( new Date( start ).setHours( 11, 0, 0 ) ),
        title: 'Meeting',
        allDay: false,
        resource: 'Room A'
    }, {
        id: 1,
        start: new Date( tomorrow.setHours( 13, 0, 0 ) ),
        end: new Date( tomorrow.setHours( 13, 0, 0 ) ),
        title: 'Presentation',
        allDay: false,
        resource: 'Room B'
    },
]

const InstructorClassesComponent = ( { studios }: { studios: IFullStudio[] } ) => {
    const { user } = useUser()
    const { setToast } = useToaster()
    const [ selectedStudio, setSelectedStudio ] = useState<IFullStudio | undefined>( undefined )
    const [ selectedRoom, setSelectedRoom ] = useState<IFullRoom | undefined>( undefined )

    // const { data: eventsList, isLoading, error } = useSWR<any>(
    //     null,
    //     () => axios.get(
    //         `${ process.env.NEXT_PUBLIC_API_URL }/instructors/${ user.id }/events`
    //     )
    //     .then( ( { data } ) => data )
    //         .catch( error => {
    //         setToast( {
    //             message: 'Erro ao buscar eventos',
    //             intent: 'danger',
    //             icon: 'error',
    //             key: Date.now()
    //         } )
    //         console.log( error )
    //     } )
    // )

    const handleSubmit = ( event: React.FormEvent<HTMLFormElement> ) => {
        event.preventDefault()
        const formData = new FormData( event.target as HTMLFormElement )
        const data = Object.fromEntries( formData )
        console.log( data )
    }

    return <>
        <H1>Aulas</H1>

        <Section
            title='Agendar aula'
            icon={ <RiAdminFill size={ 25 } /> }
            className='w-full mb-4 rounded-md'
        >
            <form onSubmit={ e => e.preventDefault() }
                className='flex flex-col p-4 m-4 gap-2 rounded-md border border-gray-300 bp5-elevation-2'
            >

                <label
                    className='w-full flex flex-row gap-6'
                >
                    <span className='min-w-[150px]'>Título</span>
                    <input id="name" name='name'
                        placeholder="Hatha Yoga"
                        className='w-full'
                    />
                </label>

                <div className='w-full flex flex-row gap-6'>
                    <span className='min-w-[150px]'>Estúdio</span>
                    <div
                        className="flex gap-4"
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

                <div className='w-full flex flex-row gap-6 content-center'>
                    <span className='min-w-[150px]'>Sala</span>
                    <div
                        className="flex gap-4"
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
                            : <div><p>Favor escolher um estúdio.</p></div>
                        }
                    </div>
                </div>
            </form>
        </Section>

        <Section title='Datas'>

            <div className='w-full flex flex-row gap-6 content-center'>
                <div className='w-full flex flex-row gap-6 content-center'>
                    <Calendar
                        selectable={ true }
                        onSelectSlot={ ( slotInfo ) => console.log( slotInfo ) }
                        onSelectEvent={ ( event ) => console.log( event ) }
                        localizer={ localizer }
                        events={ testEventsList }
                        culture='pt-br'
                        messages={ messages }
                        defaultView="week"
                        views={ [ 'week' ] }
                        min={ start }
                        max={ end }
                        step={ 60 }
                        timeslots={ 1 }
                        className="w-full"
                    />
                </div>
            </div>

        </Section>
    </>
}

const InstructorClasses = ( { studios }: { studios: IFullStudio[] } ) => (
    <WithAuth role='instructor'>
        <InstructorClassesComponent studios={ studios } />
    </WithAuth>
)

export default InstructorClasses
