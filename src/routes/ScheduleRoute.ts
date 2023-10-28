import { NextApiRequest, NextApiResponse } from "next";
import {
    createScheduleService,
    deleteScheduleService,
    getScheduleByIdService,
    getSchedulesService,
    updateScheduleService
} from '@/services/ScheduleService';

export const createScheduleRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        const schedule = await createScheduleService( req.body )
        if ( !schedule ) {
            return res.status( 500 ).json( { error: 'Could not create schedule' } )
        }
        return res.status( 201 ).json( schedule )
    } catch ( error: any ) {
        if ( error.code ) {
            return res.status( error.code ).json( error.message )
        }
        return res.status( 500 ).json( error )
    }
}

export const getScheduleByIdRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        let { scheduleId = '0' } = req.query
        if ( typeof scheduleId === 'object' ) {
            scheduleId = scheduleId[ 0 ]
        }
        const schedule = await getScheduleByIdService( scheduleId )
        if ( !schedule ) {
            return res.status( 404 ).json( { message: 'Schedule not Found' } )
        }
        return res.status( 200 ).json( schedule )
    }
    catch ( error: any ) {
        if ( error.code ) {
            return res.status( error.code ).json( error.message )
        }
        return res.status( 500 ).json( error )
    }
}

export const getSchedulesRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        const schedule = await getSchedulesService()
        return res.status( 200 ).json( schedule )
    }
    catch ( error: any ) {
        if ( error.code ) {
            return res.status( error.code ).json( error.message )
        }
        return res.status( 500 ).json( error )
    }
}

export const updateScheduleRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    let { scheduleId = '0' } = req.query
    if ( typeof scheduleId === 'object' ) {
        scheduleId = scheduleId[ 0 ]
    }
    const schedule = await updateScheduleService( scheduleId, req.body )
    if ( schedule ) {
        return res.status( 200 ).json( schedule )
    }
}

export const deleteScheduleRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    let { scheduleId = '0' } = req.query
    if ( typeof scheduleId === 'object' ) {
        scheduleId = scheduleId[ 0 ]
    }
    const deleted = await deleteScheduleService( scheduleId )
    if ( deleted != 0 ) {
        return res.status( 204 ).json( { message: 'No Content' } )
    }
    return res.status( 404 ).json( { message: 'Not found' } )
}

