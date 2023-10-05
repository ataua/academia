import { deleteStudioRoute, getStudioByIdRoute, updateStudioRoute } from '@/routes/StudioRoute';
import { NextApiRequest, NextApiResponse } from 'next';

const StudioIdRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        switch ( req.method ) {

            case 'GET':
                return await getStudioByIdRoute( req, res )

            case 'DELETE':
                return await deleteStudioRoute( req, res )

            case 'PATCH':
                return await updateStudioRoute( req, res )

            default:
                return res.status( 405 ).json( { message: 'Method not allowed' } );
        }
    } catch ( error: any ) {
        if ( error.code ) {
            return res.status( error.code ).json( { message: error.message } )
        }
        return res.status( 500 ).json( { message: 'Internal server error', error } )
    }
}

export default StudioIdRoute
