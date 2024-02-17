import Err from "@/(lib)/err";
import {
    createEventService,
    deleteEventService,
    getEventByIdService,
    getEventsService,
    updateEventService,
    getEventsByInstructorIdService,
    getEventAttendeesByIdService,
    getEventPresenceListService
} from "@/(services)/EventService";
import { NextApiRequest, NextApiResponse } from "next";

export const createEventRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        const created = await createEventService( req.body )
        if ( created ) return res.status( 201 ).json( created )
        throw new Err( 500, 'Erro ao criar evento' )
    } catch ( error: any ) {
        throw new Err( error?.code || 500, error?.message || error )
    }
}
export const getEventsRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        const query = req.query
        const events = await getEventsService( query )
        return res.status( 200 ).json( events )
    } catch ( error: any ) {
        return res.status( error?.code || 500 ).json( { message: error?.message || error } )
    }
}

export const getEventsByInstructorIdRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        let { instructorId = '0' } = req.query
        if ( typeof instructorId === 'object' ) {
            instructorId = instructorId[ 0 ]
        }
        const events = await getEventsByInstructorIdService( instructorId )
        return res.status( 200 ).json( events )
    } catch ( error: any ) {
        return res.status( error?.code || 500 ).json( { message: error?.message || error } )
    }
}

export const getEventByIdRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        let { eventId = '0' } = req.query
        if ( typeof eventId === 'object' ) {
            eventId = eventId[ 0 ]
        }
        return await getEventByIdService( eventId )
    } catch ( error: any ) {
        return res.status( error?.code || 500 ).json( { message: error?.message || error } )
    }
}

export const getEventAttendeesByIdRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        let { eventId = '0' } = req.query
        if ( typeof eventId === 'object' ) {
            eventId = eventId[ 0 ]
        }
        return await getEventAttendeesByIdService( eventId )
    } catch ( error: any ) {
        return res.status( error?.code || 500 ).json( { message: error?.message || error } )
    }
}
export const updateEventRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        let { eventId = '0' } = req.query
        if ( typeof eventId === 'object' ) {
            eventId = eventId[ 0 ]
        }
        const updated = await updateEventService( eventId, req.body )
        return res.status( 200 ).json( updated )
    } catch ( error: any ) {
        return res.status( error?.code || 500 ).json( { message: error?.message || error } )
    }
}
export const deleteEventRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        let { eventId = '0' } = req.query
        if ( typeof eventId === 'object' ) {
            eventId = eventId[ 0 ]
        }
        const deleted = await deleteEventService( eventId )
        if ( deleted === 0 ) {
            throw new Err( 404, 'Não encontrado' )
        }
        return res.status( 204 ).end()
    } catch ( error: any ) {
        return res.status( error?.code || 500 ).json( { message: error?.message || error } )
    }
}

export const getEventPresenceListRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        let { eventId = '0' } = req.query
        if ( typeof eventId === 'object' ) {
            eventId = eventId[ 0 ]
        }
        const presenceList = await getEventPresenceListService( parseInt( eventId ) )
        return res.status( 200 ).json( presenceList )
    } catch ( error: any ) {
        return res.status( error?.code || 500 ).json( { message: error?.message || error } )
    }
}
