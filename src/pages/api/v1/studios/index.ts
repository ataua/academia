import { createStudioRoute, getStudiosRoute } from '@/routes/StudioRoute';
import { NextApiRequest, NextApiResponse } from 'next';

const StudioRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        switch ( req.method ) {

            case 'GET':
                return await getStudiosRoute( req, res )

            case 'POST':
                return await createStudioRoute( req, res )

            default:
                return res.status( 405 ).json( { message: 'Method not allowed' } );
        }
    } catch ( error: any ) {
        if ( error.code ) {
            return res.status( error.code ).json( error.message )
        }
        return res.status( 500 ).json( error )
    }
}

export default StudioRoute
