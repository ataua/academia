import WithAuth from "@/(components)/WithAuth";
import api from "@/(lib)/axios";
import useSWR from "swr";
import { danger, useToaster } from "@/(context)/toasterctx";
import { end, localizer, messages, start, formats } from "@/(lib)/calendar";
import { IFullEvent, IFullRoom, IFullStudio, IFullUser } from "@/(types)/models"
import { SyntheticEvent, useCallback, useMemo, useState } from "react"
import { Calendar, Formats } from "react-big-calendar";
import {
    Button,
    Card,
    Dialog,
    H1,
    H5,
    Section,
    SectionCard,
    SwitchCard
} from "@blueprintjs/core"
import { GetServerSideProps } from "next";
import fullName from "@/(lib)/fullname";

export const getServerSideProps = ( async ( context ) => {
    try {

        const studiosRequest = api.server( context )
            .get( `/studios` )
            .then( ( { data } ) => data )
        const instructorsRequest = api.server( context )
            .get( `/instructors` )
            .then( ( { data } ) => data )
        const [ studios, instructors ] = await Promise.all( [ studiosRequest, instructorsRequest ] )
            .then( ( [ studios, instructors ] ) => [ studios, instructors ] )
        return { props: { studios, instructors } }
    } catch ( error: any ) {
        console.error( error.status, error.message )
        return { props: { studios: [], instructors: [] } }
    }
} ) satisfies GetServerSideProps<{ studios: IFullStudio[], instructors: IFullUser[] }>

const AdminEventContent = ( { studios, instructors }: { studios: IFullStudio[], instructors: IFullUser[] } ) => {
    const { data: events = [], mutate } = useSWR<IFullEvent[]>( 'events',
        () => api.client.get( '/events' )
            .then( ( { data } ) => data.filter( ( evt: IFullEvent ) => ( evt.type === 'meeting' ) ).map( ( evt: IFullEvent ) => ( {
                ...evt,
                start: new Date( evt.start ),
                end: new Date( evt.end ),
                title: `${ evt.name } - ${ fullName( evt.instructor!.name, evt.instructor!.lastName ) } (${ evt.availableSpots } vagas)`,
                allDay: false
            } ) ) )
        , { fallbackData: [] }
    )
    const [ selectedInstructor, setSelectedInstructor ] = useState<IFullUser | undefined>( undefined )
    const [ selectedStudio, setSelectedStudio ] = useState<IFullStudio | undefined>( undefined )
    const [ selectedRoom, setSelectedRoom ] = useState<IFullRoom | undefined>( undefined )
    const { setToast } = useToaster()
    const [ eventPopupData, setEventPopupData ] = useState<{ open: boolean, event?: IFullEvent }>( { open: false, event: undefined } )

    const filteredEvents = useMemo( () => {
        let res = events
        if ( selectedStudio ) {
            res = res?.filter( ( evt: IFullEvent ) => {
                // filtra os eventos cujo roomId pertence à lista de rooms de selectedStudio
                return evt.roomId === selectedStudio?.rooms?.find( ( room ) => room.id === evt.roomId )?.id
            } )
        }
        if ( selectedRoom ) {
            res = res?.filter( ( evt: IFullEvent ) => evt.roomId === selectedRoom?.id )
        }
        if ( selectedInstructor ) {
            res = res?.filter( ( evt: IFullEvent ) => evt.instructorId === selectedInstructor?.id )
        }
        return res
    }, [ events, selectedInstructor, selectedRoom, selectedStudio ] )

    const handleSelectInstructor = ( id: string ) => {
        const target = selectedInstructor?.id === id
            ? undefined
            : instructors.find( ( inst ) => inst.id === id )
        setSelectedInstructor( target )
    }

    const handleSelectStudio = ( id: number ) => {
        setSelectedRoom( undefined )
        const target = selectedStudio?.id === id
            ? undefined
            : studios.find( ( studio ) => studio.id === id )
        setSelectedStudio( target )
    }

    const handleSelectRoom = ( id: number ) => {
        const target = selectedRoom?.id === id
            ? undefined
            : selectedStudio?.rooms?.find( ( room ) => room.id === id )
        setSelectedRoom( target )
    }

    const eventPropGetter = useCallback( ( { isAuthorized }: any ) => (
        // Define estilos dos eventos
        {
            // eventos não autorizados
            ...( !isAuthorized && {
                className: '!bg-a1 text-b1'
            } ),
        }
    ), [] )

    const handleUpdateEvent = useCallback( ( evt: object, e: SyntheticEvent<HTMLElement, Event> ) => {
        setEventPopupData( { open: true, event: evt as IFullEvent } )
    }, [] )

    const updateEvent = ( id: number | undefined, isAuthorized: boolean ) => {
        if ( id ) {
            api.client.patch( `/events/${ id }`, { isAuthorized } )
                .then( ( { status } ) => {
                    if ( status === 200 ) {
                        setEventPopupData( { ...eventPopupData, event: { ...eventPopupData.event, isAuthorized } as IFullEvent } )
                        mutate()
                    } else {
                        setToast( danger( 'Erro ao atualizar evento' ) )
                        setEventPopupData( { open: false, event: undefined } )
                    }
                } )
        }
    }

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
            <H1>Gerenciamento de Eventos</H1>

            <Section title="Filtrar Eventos" className='mb-4 rounded-md' collapsible>
                <SectionCard
                    padded={ true }
                    className='flex flex-col gap-2 rounded-md'
                >

                    <Card className='flex flex-col gap-2' elevation={ 2 }>
                        <H5 className='text-b1'>Estúdio</H5>
                        <div className="flex flex-row gap-2">
                            { studios.map( ( { id, name } ) => (
                                <Button
                                    key={ id }
                                    onClick={ () => handleSelectStudio( id ) }
                                    text={ name }
                                    intent={ selectedStudio?.id === id ? 'primary' : 'none' }
                                    className='btn'
                                />
                            ) ) }
                        </div>

                        <H5 className='mt-2 text-b1'>Sala</H5>
                        <div className="flex flex-row gap-2">
                            { selectedStudio
                                ? selectedStudio?.rooms?.map( ( { id, name } ) => (
                                    <Button
                                        key={ id }
                                        onClick={ () => handleSelectRoom( id ) }
                                        text={ name }
                                        intent={ selectedRoom?.id === id ? 'primary' : 'none' }
                                        className='btn'
                                    />
                                ) )
                                : <p className='text-red-600'>Selecione um estúdio</p>
                            }
                        </div>
                    </Card>

                    <Card elevation={ 2 }>
                        <H5 className='text-b1'>Professor</H5>
                        <div className="flex flex-row gap-2">
                            { instructors.map( ( { id, name, lastName } ) => (
                                <Button
                                    key={ id }
                                    onClick={ () => handleSelectInstructor( id ) }
                                    text={ fullName( name, lastName ) }
                                    intent={ selectedInstructor?.id === id ? 'primary' : 'none' }
                                    className='btn'
                                />

                            ) ) }
                        </div>
                    </Card>

                </SectionCard>
            </Section>

            <Section title="Eventos" className='rounded-md'>
                <Calendar
                    selectable={ false }
                    onSelectEvent={ handleUpdateEvent }
                    resourceTitleAccessor={ event => ( event as IFullEvent ).title }
                    resourceIdAccessor={ event => ( event as IFullEvent ).id }
                    localizer={ localizer }
                    events={ filteredEvents }
                    culture='pt-br'
                    eventPropGetter={ eventPropGetter }
                    dayPropGetter={ dayPropGetter }
                    messages={ messages }
                    defaultView="week"
                    views={ [ 'week', 'day' ] }
                    min={ start }
                    formats={ formats }
                    max={ end }
                    dayLayoutAlgorithm='no-overlap'
                    step={ 15 }
                    timeslots={ 2 }
                    allDayAccessor={ () => false }
                    showAllEvents={ false }
                    className="w-full"
                />
            </Section>

            <Dialog
                title="Atualizar Evento"
                onClose={ () => {
                    setEventPopupData( { open: false, event: undefined } )
                } }
                isOpen={ eventPopupData.open }
                className='w-full sm:w-[80vw] max-w-[800px]'
            >
                <div className='p-2'>
                    { !!eventPopupData.event && ( <>
                        <h3>{ eventPopupData?.event?.name }</h3>
                        <p>{ eventPopupData?.event?.description }</p>
                        <p className='flex'>Professor:&nbsp;<span className="text-b1">{ fullName(
                            ( instructors.find(
                                ( inst ) => inst.id === eventPopupData?.event?.instructorId
                            ) as IFullUser )?.name,
                            ( instructors.find(
                                ( inst ) => inst.id === eventPopupData?.event?.instructorId
                            ) as IFullUser )?.lastName
                        ) }</span></p>
                        <p className='flex'>Estúdio:&nbsp;<span className="text-b1">{ studios.find( studio => studio?.rooms?.find( room => room.id === eventPopupData?.event?.roomId ) )?.name }</span></p>
                        <p className='flex'>Sala:&nbsp;<span className="text-b1">{ studios.find( studio => studio?.rooms?.find( room => room.id === eventPopupData?.event?.roomId ) )?.rooms?.find( room => room.id === eventPopupData?.event?.roomId )?.name }</span></p>
                        <p className='flex'>Vagas disponíveis:&nbsp;<span className="text-b1">{ eventPopupData?.event?.availableSpots }</span></p>

                        <SwitchCard
                            checked={ eventPopupData?.event?.isAuthorized }
                            alignIndicator='right'
                            compact={ true }
                            onClick={ () => updateEvent( eventPopupData?.event?.id, !eventPopupData?.event?.isAuthorized ) }
                            label='Autorizado: '
                            className='mb-4 w-fit'
                        />
                    </> ) }
                </div>
            </Dialog>
        </>
    )
}

const AdminEvent = ( { studios, instructors }: { studios: IFullStudio[], instructors: IFullUser[] } ) => (
    <WithAuth role='admin'>
        <AdminEventContent studios={ studios } instructors={ instructors } />
    </WithAuth>
)

export default AdminEvent
