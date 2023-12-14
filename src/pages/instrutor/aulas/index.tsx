import Loading from "@/(components)/Loading"
import WithAuth from "@/(components)/WithAuth"
import axios from "axios"
import useSWR from "swr"
import type { GetServerSideProps } from 'next'
import { IFullEvent, IFullRoom, IFullStudio, IFullUser } from "@/(types)/models"
import {
    H1,
    Section,
    Button,
} from "@blueprintjs/core"
import { useToaster } from "@/(context)/toasterctx"
import { RiAdminFill } from "react-icons/ri"
import { useState } from "react"
import { Calendar } from 'react-big-calendar';
import { end, localizer, messages, start, tomorrow } from "@/(lib)/calendar"
import 'react-big-calendar/lib/css/react-big-calendar.css';
import api from "@/(lib)/axios"
import { getToken } from "next-auth/jwt"

interface IError {
    name: string;
    description: string;
    roomId: number;
    availableSpots: number;
}

export const getServerSideProps = ( async ( context ) => {
    const user = await getToken( { req: context.req, secret: process.env.NEXTAUTH_SECRET } )

    // TODO: get events by room

    const studiosReq = api.server( context ).get( `/studios` )
    const eventsReq = api.server( context ).get( `/instructors/${ user?.id }/events` )
    const [ studiosRes, eventsRes ] = await axios.all( [ studiosReq, eventsReq ] )
    return { props: { studios: studiosRes.data, events: eventsRes.data } }
} ) satisfies GetServerSideProps<{ studios: IFullStudio[], events: IFullEvent[] }>

const InstructorClassesComponent = ( { studios, events }: { studios: IFullStudio[], events: IFullEvent[] } ) => {
    const { setToast } = useToaster()
    const [ selectedStudio, setSelectedStudio ] = useState<IFullStudio | undefined>( undefined )
    const [ selectedRoom, setSelectedRoom ] = useState<IFullRoom | undefined>( undefined )
    const [ selectedEvent, setSelectedEvent ] = useState<IFullEvent | undefined>( undefined )

    const handleSelectSlot = ( slot: any ) => {
        console.log( slot )
    }
    const handleSelectEvent = ( evt: any ) => {
        console.log( evt )
        setSelectedEvent( evt )
    }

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
                    { selectedRoom
                        ? <Calendar
                            selectable={ true }
                            onSelectSlot={ handleSelectSlot }
                            onSelectEvent={ handleSelectEvent }
                            localizer={ localizer }
                            events={ events }
                            culture='pt-br'
                            messages={ messages }
                            defaultView="week"
                            views={ [ 'week' ] }
                            min={ start }
                            max={ end }
                            step={ 15 }
                            timeslots={ 2 }
                            className="w-full"
                        />
                        : <p className='p-4 text-center'>Selecione uma sala</p>
                    }
                </div>
            </div>

        </Section>
    </>
}

const InstructorClasses = ( { studios, events }: { studios: IFullStudio[], events: IFullEvent[] } ) => (
    <WithAuth role='instructor'>
        <InstructorClassesComponent studios={ studios } events={ events } />
    </WithAuth>
)

export default InstructorClasses
