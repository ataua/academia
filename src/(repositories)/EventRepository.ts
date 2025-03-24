import Err from "@/(lib)/err";
import { AttendeeModel } from "@/(models)/AttendeeModel";
import { EventModel } from "@/(models)/EventModel";
import { RoomModel } from "@/(models)/RoomModel";
import { StudioModel } from "@/(models)/StudioModel";
import { UserModel } from "@/(models)/UserModel";
import { IEvent } from "@/(types)/models";
import { Op } from "sequelize";

/**
 * Cria um novo evento
 * @param eventData Dados do evento a ser criado
 * @returns O evento criado, ou um erro caso n o tenha sido poss vel criar
 */
export const createEvent = async ( eventData: IEvent ) => {
    try {
        const created = await EventModel.create( eventData )
        if ( !created ) throw new Err( 500, "Erro ao criar evento" )
        return created
    } catch ( error: any ) {
        throw new Err( error?.code || 500, error?.message || error )
    }
}

/**
 * Cria v rios eventos de uma vez
 * @param eventData Uma lista de objetos com os dados dos eventos a serem criados
 * @returns Uma lista com os eventos criados, ou um erro caso não tenha sido possível criar
 */
export const bulkCreateEvent = async ( eventData: IEvent[] ) => {
    try {
        const created = await EventModel.bulkCreate( eventData )
        if ( !created ) throw new Err( 500, "Erro ao criar evento" )
        return created
    } catch ( error: any ) {
        throw new Err( error?.code || 500, error?.message || error )
    }
}

/**
 * Busca eventos
 * @param query Um objeto com filtros para a busca. Aceita as seguintes propriedades:
 * - isAuthorized: boolean. Se verdadeiro, só serão retornados os eventos autorizados
 * - roomId: number. Filtra os eventos para uma sala específica
 * - instructorId: number. Filtra os eventos para um instrutor específico
 * - studioId: number. Filtra os eventos para um estúdio específico
 * @returns Uma lista com os eventos encontrados, ou um erro caso nío tenha sido possível encontrar
 */
export const getEvents = async ( query?: any ) => {
    try {
        const events = await EventModel.findAll( {
            where: {
                end: { [ Op.gt ]: new Date() },
                ...query,
                ...( query.isAuthorized === 'true' && { isAuthorized: true } )
            },
            include: [
                {
                    model: UserModel,
                    as: 'instructor',
                    attributes: [ 'id', 'name', 'lastName' ],
                    order: [ [ 'name', 'ASC' ] ]
                },
                {
                    model: RoomModel,
                    as: 'room',
                    attributes: [ 'id', 'name' ],
                    include: [
                        {
                            model: StudioModel,
                            as: 'studio',
                            attributes: [ 'id', 'name' ]
                        }
                    ]
                }
            ],
            order: [ [ 'start', 'ASC' ] ]
        } )
        return events
    } catch ( error: any ) {
        throw new Err( error?.code || 500, error?.message || error )
    }
}

export const getEventsByInstructorId = async ( instructorId: string ) => {
    try {
        return await EventModel.findAll( {
            where: { instructorId },
            include: [
                {
                    model: UserModel,
                    as: 'eventAttendees',
                    order: [ [ 'name', 'ASC' ] ]
                }
            ],
            order: [ [ 'start', 'ASC' ] ]
        } )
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
        const event = await EventModel.findByPk( eventId, {
            include: [
                {
                    model: UserModel,
                    as: 'eventAttendees',
                    order: [ [ 'name', 'ASC' ] ]
                }
            ],
            order: [ [ 'start', 'ASC' ] ]
        } )
        return event?.get( 'eventAttendees' )
    } catch ( error: any ) {
        throw new Err( error?.code || 500, error?.message || error )
    }
}

export const getEventPresenceList = async ( eventId: number ) => {
    const presenceList = await AttendeeModel.findAll( {
        where: { eventId }
    } )
    return presenceList
}

