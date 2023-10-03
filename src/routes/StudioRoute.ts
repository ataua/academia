import { createStudioService, deleteStudioService, getStudioByIdService, getStudiosService, updateStudioService } from '@/services/StudioServices';
import { NextApiRequest, NextApiResponse } from 'next';

export const createStudioRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        const studio = await createStudioService( req.body )
        if ( studio ) {
            return res.status( 200 ).json( studio )
        }
        return res.status( 400 ).json( { message: 'Error creating new studio.' } )
    } catch ( error ) {
        throw error
    }
}

export const getStudiosRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        const studios = await getStudiosService()
        return res.status( 200 ).json( studios )
    } catch ( error ) {
        throw error
    }
}

export const getStudioById = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        let { id } = req.query
        if ( !id ) {
            return res.status( 400 ).json( { message: 'Id is necessary' } )
        }
        if ( typeof id === 'object' ) {
            id = id[ 0 ]
        }
        const studio = await getStudioByIdService( parseInt( id ) )
        if ( studio ) {
            return res.status( 200 ).json( studio )
        }
        return res.status( 404 ).json( { message: 'Not Found' } )
    } catch ( error ) {
        throw error
    }
}

export const updateStudioRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        let { id } = req.query
        if ( !id ) {
            return res.status( 400 ).json( { message: 'Id is necessary' } )
        }
        if ( typeof id === 'object' ) {
            id = id[ 0 ]
        }
        const { studioData } = req.body
        const updated = await updateStudioService( parseInt( id ), studioData )
        if ( updated ) {
            return res.status( 200 ).json( updated )
        }
        return res.status( 404 ).json( { message: 'Not Found' } )
    } catch ( error ) {
        throw error
    }
}

export const deleteStudioRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        let { id } = req.query
        if ( !id ) {
            return res.status( 400 ).json( { message: 'Id is necessary' } )
        }
        if ( typeof id === 'object' ) {
            id = id[ 0 ]
        }
        const deleted = await deleteStudioService( parseInt( id ) )
        if ( deleted != 0 ) {
            return res.status( 204 ).json( { message: 'No Content' } )
        }
        return res.status( 404 ).json( { message: 'Not Found' } )
    }
    catch ( error ) {
        throw error
    }
}
