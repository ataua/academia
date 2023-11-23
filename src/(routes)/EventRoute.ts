import Err from "@/lib/err";
import {
    createEventService,
    deleteEventService,
    getEventByIdService,
    getEventsService,
    updateEventService
} from "@/(services)/EventService";
import { NextApiRequest, NextApiResponse } from "next";

export const createEventRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        return await createEventService( req.body )
    } catch ( error: any ) {
        if ( error?.code ) throw error
        throw new Err( 500, error?.message )
    }
}
export const getEventsRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        return await getEventsService()
    } catch ( error: any ) {
        if ( error?.code ) throw error
        throw new Err( 500, error?.message )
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
        if ( error?.code ) throw error
        throw new Err( 500, error?.message )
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
        if ( error?.code ) throw error
        throw new Err( 500, error?.message )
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
            throw new Err( 404, 'Not Found' )
        }
        return res.status( 204 ).json( { message: 'No content' } )
    } catch ( error: any ) {
        if ( error?.code ) throw error
        throw new Err( 500, error?.message )
    }
}
