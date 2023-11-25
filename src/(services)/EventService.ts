import Err from "@/lib/err";
import { createEvent, deleteEvent, getEventById, getEvents, updateEvent } from "@/(repositories)/EventRepository";
import { IEvent } from "@/(types)/models";

export const createEventService = async ( eventData: IEvent ) => {
    try {
        return await createEvent( eventData )
    } catch ( error: any ) {
        if ( error?.code ) throw error
        throw new Err( 500, error?.message )
    }
}

export const getEventsService = async () => {
    try {
        return await getEvents()
    } catch ( error: any ) {
        if ( error?.code ) throw error
        throw new Err( 500, error?.message )
    }
}

export const getEventByIdService = async ( eventId: string ) => {
    try {
        const event = await getEventById( parseInt( eventId ) )
        if ( !event ) throw new Err( 404, 'Não encontrado' )
        return event
    } catch ( error: any ) {
        if ( error?.code ) throw error
        throw new Err( 500, error?.message )
    }
}

export const updateEventService = async ( eventId: string, eventData: IEvent ) => {
    try {
        return await updateEvent( parseInt( eventId ), eventData )
    } catch ( error: any ) {
        if ( error?.code ) throw error
        throw new Err( 500, error?.message )
    }
}

export const deleteEventService = async ( eventId: string ) => {
    try {
        const deleted = await deleteEvent( parseInt( eventId ) )
        if ( deleted === 0 ) throw new Err( 404, 'Não encontrado' )
        return deleted
    } catch ( error: any ) {
        if ( error?.code ) throw error
        throw new Err( 500, error?.message )
    }
}
