import 'react-big-calendar/lib/css/react-big-calendar.css';
import 'react-big-calendar/lib/addons/dragAndDrop/styles.css';
import WithAuth from "@/(components)/WithAuth"
import type { GetServerSideProps } from 'next'
import { Button, Divider, H1, H5, Section } from "@blueprintjs/core"
import { RiAdminFill } from 'react-icons/ri';
import { IEvent, IFullEvent, IFullStudio, IFullUser } from '@/(types)/models';
import { useCallback, useMemo, useState } from 'react';
import { Calendar } from 'react-big-calendar';
import api from '@/(lib)/axios';
import { end, formats, localizer, messages, start } from '@/(lib)/calendar';
import useSWR from 'swr';
import { useSession } from 'next-auth/react';
import { danger, useToaster } from '@/(context)/toasterctx';
import fullName from '@/(lib)/fullname';

export const getServerSideProps = ( async ( context ) => {
    try {
        const instructorsReq = await api.server( context ).get( `/instructors` )
        const studiosReq = await api.server( context ).get( `/studios` )

        const [ instructors, studios, mainEvents ] = await Promise.all( [ instructorsReq, studiosReq ] ).then( ( [ instructors, studios ] ) => [ instructors.data, studios.data ] )
        return { props: { instructors, studios } }
    } catch ( error: any ) {
        console.error( error.status, error.message )
        return { props: { instructors: [], studios: [] } }
    }
} ) satisfies GetServerSideProps<{ instructors: IFullUser[], studios: IFullStudio[] }>

const swrOptions = {
    dedupingInterval: 400, // requisições feitas nesse intervalo serão consideradas a mesma
    revalidateOnFocus: false, // altera comportamento padrão do SWR
    refreshInterval: 0 // não atualiza os dados automaticamente
}

const Classes = ( { instructors, studios }: { instructors: IFullUser[], studios: IFullStudio[] } ) => {
    const { data: session } = useSession()
    const { setToast } = useToaster()
    const [ selectedInstructor, setSelectedInstructor ] = useState<IFullUser | undefined>( undefined )
    const [ selectedStudio, setSelectedStudio ] = useState<IFullStudio | undefined>( undefined )

    const { data: userEvents = [], mutate: mutateUserEvents } = useSWR<IFullEvent[]>(
        'userEvents',
        () => api.client.get( `/users/${ session?.user.id }/events?type=class` )
            .then( ( { data } ) => data.map( ( evt: IFullEvent ) => ( {
                ...evt,
                start: new Date( evt.start ),
                end: new Date( evt.end ),
                title: `${ evt.name } - ${ fullName( evt.instructor!.name, evt.instructor!.lastName ) } (${ evt.availableSpots } vagas)`,
                allDay: false
            } ) ) ),
        swrOptions
    )

    const { data: mainEvents = [], mutate: mutateMainEvents } = useSWR<IFullEvent[]>(
        'mainEvents',
        () => api.client.get( `/events?type=class&isAuthorized=true&t=${ new Date().getTime() }` )
            .then( ( { data } ) => data.map( ( evt: IFullEvent ) => ( {
                ...evt,
                start: new Date( evt.start ),
                end: new Date( evt.end ),
                title: `${ evt.name } - ${ fullName( evt.instructor!.name, evt.instructor!.lastName ) } (${ evt.availableSpots } vagas)`,
                allDay: false
            } ) ) ),
        swrOptions
    )

    const handleSelectEvent = useCallback( ( event: object ) => {
        if ( userEvents?.find( evt => evt.id === ( event as IFullEvent ).id ) ) {
            api.client.delete( `/users/${ session?.user.id }/events/${ ( event as IFullEvent ).id }` )
                .then( ( { status } ) => {
                    if ( status === 200 || status === 204 ) {
                        mutateMainEvents()
                        mutateUserEvents( currentEvents => currentEvents?.filter( evt => evt.id !== ( event as IFullEvent ).id ) )
                    } else {
                        setToast( danger( 'Erro ao cancelar aula' ) )
                    }
                } )
                .catch( error => {
                    setToast( danger( 'Erro ao cancelar aula' ) )
                    console.log( error )
                } )
        } else {
            if ( ( event as IFullEvent ).availableSpots === 0 ) {
                setToast( danger( 'Aula lotada' ) )
                return
            }
            api.client.post( `/users/${ session?.user.id }/events/${ ( event as IFullEvent ).id }` )
                .then( ( { status } ) => {
                    if ( status === 200 || status === 201 ) {
                        mutateMainEvents()
                        mutateUserEvents( ( currentEvents = [] ) => [ ...currentEvents, event as IFullEvent ] )
                    } else {
                        setToast( danger( 'Erro ao agendar aula' ) )
                    }
                } )
                .catch( error => {
                    setToast( danger( 'Erro ao agendar aula' ) )
                    console.log( error )
                } )
        }
    }, [ mutateMainEvents, mutateUserEvents, session?.user.id, setToast, userEvents ] )

    const handleSelectInstructor = ( id: string ) => {
        if ( selectedInstructor?.id === id ) {
            setSelectedInstructor( undefined )
        } else {
            setSelectedInstructor( instructors.find( instr => instr.id === id ) )
        }
    }

    const handleSelectStudio = ( id: number ) => {
        if ( selectedStudio?.id === id ) {
            setSelectedStudio( undefined )
        } else {
            const studio = studios.find( studio => studio.id === id )
            setSelectedStudio( studio )
        }
        setSelectedInstructor( undefined )
    }

    const events = useMemo(
        () => {
            let filtered = mainEvents
            if ( selectedInstructor ) {
                filtered = filtered?.filter( evt => evt.instructorId === selectedInstructor.id )
            }
            if ( selectedStudio ) {
                filtered = filtered?.filter( evt =>
                    selectedStudio?.rooms?.some( room => room.id === evt.roomId )
                )
            }
            return filtered
        }, [ mainEvents, selectedInstructor, selectedStudio ]
    )

    const availableInstructors = useMemo(
        () => {
            let filtered = instructors
            if ( selectedStudio ) {
                filtered = filtered?.filter( instr =>
                    mainEvents.some( evt =>
                        selectedStudio?.rooms?.some( room => room.id === evt.roomId && evt.instructorId === instr.id )
                    )
                );
            }
            return selectedStudio ? filtered : []
        },
        [ instructors, mainEvents, selectedStudio ]
    )

    const eventPropGetter = useCallback( ( { id, availableSpots }: any ) => (
        // Define estilos dos eventos
        {
            // eventos do usuário atual
            ...( !!userEvents?.find( evt => evt.id === id ) && {
                className: '!bg-green-500'
            } ),
            // eventos com vagas esgotadas
            ...( !userEvents?.find( evt => evt.id === id ) && ( availableSpots <= 0 ) && {
                className: '!bg-gray-300 !pointer-events-none !cursor-not-allowed'
            } ),
        }
    ), [ userEvents ] )


    const dayPropGetter = useCallback( ( day: any ) => ( {
        ...( day.getDay() === 0 && {
            className: '!w-0 !hidden'
        } ),
        ...( day.getDay() === 6 && {
            className: '!bg-yellow-50'
        } )
    } ), [] )

    return <>
        <H1>Agendar Aulas</H1>

        <Section
            title='Filtros'
            icon={ <RiAdminFill size={ 25 } /> }
            className='w-full mb-4 rounded-md'
        >

            <div className='flex flex-col p-4 m-4 gap-2 rounded-md border border-gray-300 bp5-elevation-2 bg-orange-200' >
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

            <div className='flex flex-col p-4 m-4 gap-2 rounded-md border border-gray-300 bp5-elevation-2 bg-orange-200' >
                <div className='w-full flex flex-col'>
                    <H5 className='w-full'>Professor</H5>
                    <div
                        className="flex gap-2 flex-wrap"
                    >
                        { !!selectedStudio
                            ? !!availableInstructors.length
                                ? availableInstructors?.map( ( { id, name, lastName } ) => (
                                    <Button
                                        key={ id }
                                        className='btn'
                                        intent={ selectedInstructor?.id === id ? 'primary' : undefined }
                                        text={ `${ name } ${ lastName }` }
                                        type='button'
                                        onClick={ () => handleSelectInstructor( id ) }
                                    />
                                ) )
                                : <p>Não há aulas cadastradas para esse estúdio</p>
                            : <p>Por favor, selecione um estúdio</p>
                        }
                    </div>
                </div>

            </div>
        </Section>

        <Section title='Calendário' className='rounded-md'>

            <div className='px-4 w-full flex flex-col sm:flex-row gap-2 content-center justify-between'>
                <span className='flex flex-row flex-nowrap gap-2'>
                    <div className="w-4 h-4 bg-[#3174ad] rounded-full"></div>
                    <span>Disponível</span>
                </span>
                <span className='flex flex-row flex-nowrap gap-2'>
                    <div className="w-4 h-4 bg-green-500 rounded-full sm:ml-4"></div>
                    <span>Agendado</span>
                </span>
                <span className='flex flex-row flex-nowrap gap-2'>
                    <div className="w-4 h-4 bg-green-300 rounded-full sm:ml-4"></div>
                    <span>Sem vagas</span>
                </span>
            </div>
            <div className='px-4 w-full flex flex-col sm:flex-row gap-2 content-center justify-between'>
                <span>* Clique para agendar ou cancelar um horário</span>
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
                            events={ events }
                            culture='pt-br'
                            eventPropGetter={ eventPropGetter }
                            dayPropGetter={ dayPropGetter }
                            messages={ messages }
                            defaultView="week"
                            views={ [ 'week' ] }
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
                        : <p className='p-4 text-center'>Selecione um professor</p>
                    }
                </div>
            </div>


        </Section>

    </>
}

const UserClasses = ( { instructors, studios }: { instructors: IFullUser[], studios: IFullStudio[] } ) => (
    <WithAuth role='user'>
        <Classes
            instructors={ instructors }
            studios={ studios }
        />
    </WithAuth>
)

export default UserClasses
