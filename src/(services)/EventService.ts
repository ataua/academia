import Err from "@/(lib)/err";
import {
    createEvent,
    bulkCreateEvent,
    deleteEvent,
    getEventById,
    getEvents,
    updateEvent,
    getEventsByInstructorId,
    getEventAttendeesById,
    getEventPresenceList
} from "@/(repositories)/EventRepository";
import { IEvent } from "@/(types)/models";

export const createEventService = async ( eventData: IEvent | IEvent[] ) => {
    try {
        if ( eventData.hasOwnProperty( 'length' ) ) {
            return await bulkCreateEvent( eventData as IEvent[] )
        }
        return await createEvent( eventData as IEvent )
    } catch ( error: any ) {
        throw new Err( error?.code || 500, error?.message || error )
    }
}

export const getEventsService = async ( query?: any ) => {
    try {
        delete query.t
        return await getEvents( query )
    } catch ( error: any ) {
        throw new Err( error?.code || 500, error?.message || error )
    }
}

export const getEventByIdService = async ( eventId: string ) => {
    try {
        const event = await getEventById( parseInt( eventId ) )
        if ( !event ) throw new Err( 404, 'Não encontrado' )
        return event
    } catch ( error: any ) {
        throw new Err( error?.code || 500, error?.message || error )
    }
}

export const updateEventService = async ( eventId: string, eventData: IEvent ) => {
    try {
        if ( eventData.price && typeof eventData.price === 'string' ) {
            eventData.price = parseInt( ( eventData.price as string ).replace( /\D/, '' ) )
        }
        return await updateEvent( parseInt( eventId ), eventData )
    } catch ( error: any ) {
        throw new Err( error?.code || 500, error?.message || error )
    }
}

export const deleteEventService = async ( eventId: string ) => {
    try {
        const deleted = await deleteEvent( parseInt( eventId ) )
        if ( deleted === 0 ) throw new Err( 404, 'Não encontrado' )
        return deleted
    } catch ( error: any ) {
        throw new Err( error?.code || 500, error?.message || error )
    }
}

export const getEventsByInstructorIdService = async ( instructorId: string ) => {
    try {
        return await getEventsByInstructorId( instructorId )
    } catch ( error: any ) {
        throw new Err( error?.code || 500, error?.message || error )
    }
}

export const getEventAttendeesByIdService = async ( eventId: string ) => {
    try {
        return await getEventAttendeesById( parseInt( eventId ) )
    } catch ( error: any ) {
        throw new Err( error?.code || 500, error?.message || error )
    }
}

export const getEventPresenceListService = async ( eventId: number ) => {
    try {
        return await getEventPresenceList( eventId )
    } catch ( error: any ) {
        throw new Err( error?.code || 500, error?.message || error )
    }
}
