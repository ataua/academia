import { deleteStudioService, getStudioByIdService, updateStudioService } from '@/services/StudioServices';
import { NextApiRequest, NextApiResponse } from 'next';

const StudioIdRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        let { id } = req.query
        if ( !id ) {
            return res.status( 400 ).json( { message: 'Id is necessary' } )
        }
        if ( typeof id === 'object' ) {
            id = id[ 0 ]
        }
        console.log( id )
        switch ( req.method ) {
            case 'GET':
                const studio = await getStudioByIdService( parseInt( id ) )
                if ( studio ) {
                    return res.status( 200 ).json( studio )
                }
                return res.status( 404 ).json( { message: 'Not Found' } )
            case 'DELETE':
                const deleted = await deleteStudioService( parseInt( id ) )
                if ( deleted != 0 ) {
                    return res.status( 204 ).json( { message: 'No Content' } )
                }
                return res.status( 404 ).json( { message: 'Not Found' } )
            case 'PATCH':
                const updated = await updateStudioService( parseInt( id ), req.body )
                if ( updated ) {
                    return res.status( 201 ).json( updated )
                }
                return res.status( 404 ).json( { message: 'Not Found' } )
            default:
                return res.status( 405 ).json( { message: 'Method not allowed' } );
        }
    } catch ( error ) {
        throw error
    }
}

export default StudioIdRoute
