import { createStudioService, deleteStudioService, getStudioByIdService, getStudiosService, updateStudioService } from '@/services/StudioService';
import { NextApiRequest, NextApiResponse } from 'next';

export const createStudioRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        const studio = await createStudioService( req.body )
        if ( studio ) {
            return res.status( 201 ).json( studio )
        }
        return res.status( 500 ).json( { message: 'Error creating new studio.' } )
    } catch ( error: any ) {
        if ( error.code ) {
            return res.status( error.code ).json( error.message )
        } else {
            return res.status( 500 ).json( { message: 'Internal Server Error', error } )
        }
    }
}

export const getStudiosRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        const studios = await getStudiosService()
        return res.status( 200 ).json( studios )
    } catch ( error: any ) {
        if ( error.code ) {
            return res.status( error.code ).json( error.message )
        } else {
            return res.status( 500 ).json( { message: 'Internal Server Error', error } )
        }
    }
}

export const getStudioByIdRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        let { id = '0' } = req.query
        if ( typeof id === 'object' ) {
            id = id[ 0 ]
        }
        const studio = await getStudioByIdService( parseInt( id ) )
        if ( studio ) {
            return res.status( 200 ).json( studio )
        }
        return res.status( 404 ).json( { message: 'Studio not Found' } )
    } catch ( error: any ) {
        if ( error.code ) {
            return res.status( error.code ).json( error.message )
        } else {
            return res.status( 500 ).json( { message: 'Internal Server Error', error } )
        }
    }
}

export const updateStudioRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        let { id = '0' } = req.query
        if ( typeof id === 'object' ) {
            id = id[ 0 ]
        }
        const { studioData } = req.body
        const updated = await updateStudioService( parseInt( id ), studioData )
        if ( updated ) {
            return res.status( 200 ).json( updated )
        }
        return res.status( 404 ).json( { message: 'Studio not Found' } )
    } catch ( error: any ) {
        if ( error.code ) {
            return res.status( error.code ).json( error.message )
        } else {
            return res.status( 500 ).json( { message: 'Internal Server Error', error } )
        }
    }
}

export const deleteStudioRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        let { id = '0' } = req.query
        if ( typeof id === 'object' ) {
            id = id[ 0 ]
        }
        const deleted = await deleteStudioService( parseInt( id ) )
        if ( deleted != 0 ) {
            return res.status( 204 ).json( { message: 'No Content' } )
        }
        return res.status( 404 ).json( { message: 'Studio not Found' } )
    }
    catch ( error: any ) {
        if ( error.code ) {
            return res.status( error.code ).json( error.message )
        } else {
            return res.status( 500 ).json( { message: 'Internal Server Error', error } )
        }
    }
}
