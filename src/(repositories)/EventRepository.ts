import Err from "@/(lib)/err";
import { EventModel } from "@/(models)/EventModel";
import { IEvent } from "@/(types)/models";

export const createEvent = async ( eventData: IEvent ) => {
    try {
        const created = await EventModel.create( eventData )
        if ( !created ) throw new Err( 500, "Erro ao criar evento" )
        return created
    } catch ( error: any ) {
        throw new Err( error?.code || 500, error?.message || error )
    }
}
export const bulkCreateEvent = async ( eventData: IEvent[] ) => {
    try {
        const created = await EventModel.bulkCreate( eventData )
        if ( !created ) throw new Err( 500, "Erro ao criar evento" )
        return created
    } catch ( error: any ) {
        throw new Err( error?.code || 500, error?.message || error )
    }
}
export const getEvents = async () => {
    try {
        const events = await EventModel.findAll()
        return events
    } catch ( error: any ) {
        throw new Err( error?.code || 500, error?.message || error )
    }
}

export const getEventsByInstructorId = async ( instructorId: string ) => {
    try {
        return await EventModel.findAll( { where: { instructorId } } )
    } catch ( error: any ) {
        throw new Err( error?.code || 500, error?.message || error )
    }
}

export const getEventById = async ( eventId: number ) => {
    try {
        const event = await EventModel.findByPk( eventId )
        if ( !event ) throw new Err( 404, 'Não encontrado' )
        return event
    } catch ( error: any ) {
        throw new Err( error?.code || 500, error?.message || error )
    }
}

export const updateEvent = async ( eventId: number, eventData: IEvent ) => {
    try {
        const event = await EventModel.findByPk( eventId )
        if ( !event ) throw new Err( 404, 'Não encontrado' )
        await event.update( eventData )
        await event.save()
        return event.get( { plain: true } )
    } catch ( error: any ) {
        throw new Err( error?.code || 500, error?.message || error )
    }
}

export const deleteEvent = async ( eventId: number ) => {
    try {
        return await EventModel.destroy( { where: { id: eventId } } )
    } catch ( error: any ) {
        throw new Err( error?.code || 500, error?.message || error )
    }
}

export const getEventAttendeesById = async ( eventId: number ) => {
    try {
        const event = await EventModel.findByPk( eventId, { include: [ 'attendees' ] } )
        return event?.get( 'attendees' )
    } catch ( error: any ) {
        throw new Err( error?.code || 500, error?.message || error )
    }
}
