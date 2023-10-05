import { NextApiRequest, NextApiResponse } from 'next';
import {
    createRoomService,
    getRoomByIdService,
    getRoomsService,
    deleteRoomService,
    updateRoomService
} from '@/services/RoomService';

export const getRoomByIdRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        let { id = '0' } = req.query;
        if ( typeof id === 'object' ) {
            id = id[ 0 ]
        }
        const room = await getRoomByIdService( parseInt( id ) )
        if ( room ) {
            return res.status( 200 ).json( room );
        }
        return res.status( 404 ).json( { message: 'Room not found' } )
    } catch ( error: any ) {
        if ( error.code ) {
            return res.status( error.code ).json( error.message )
        } else {
            return res.status( 500 ).json( { message: 'Internal Server Error', error } )
        }
    }
}

export const createRoomRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        const room = await createRoomService( req.body )
        if ( room ) {
            return res.status( 201 ).json( room )
        }
        return res.status( 500 ).json( { message: 'Room could not be created' } )
    }
    catch ( error: any ) {
        if ( error.code ) {
            return res.status( error.code ).json( error.message )
        } else {
            return res.status( 500 ).json( { message: 'Internal Server Error', error } )
        }
    }
}

export const getRoomsRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        return await getRoomsService()
    } catch ( error: any ) {
        if ( error.code ) {
            return res.status( error.code ).json( error.message )
        } else {
            return res.status( 500 ).json( { message: 'Internal Server Error', error } )
        }
    }
}
export const updateRoomRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        let { id = '0' } = req.query
        if ( typeof id === 'object' ) {
            id = id[ 0 ]
        }
        return await updateRoomService( parseInt( id  ), req.body )
    } catch ( error: any ) {
        if ( error.code ) {
            return res.status( error.code ).json( error.message )
        } else {
            return res.status( 500 ).json( { message: 'Internal Server Error', error } )
        }
    }
}
export const deleteRoomRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        let { id = '0' } = req.query
        if ( typeof id === 'object' ) {
            id = id[ 0 ]
        }
        const deleted = await deleteRoomService( parseInt( id ) )
        if ( deleted !== 0 ) {
            return res.status( 204 ).json( { message: 'No Content' } )
        }
        return res.status( 404 ).json( { message: 'Room not found' } )
    } catch ( error: any ) {
        if ( error.code ) {
            return res.status( error.code ).json( error.message )
        } else {
            return res.status( 500 ).json( { message: 'Internal Server Error', error } )
        }
    }
}

