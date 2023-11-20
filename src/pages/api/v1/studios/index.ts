import { createStudioRoute, getStudiosRoute } from '@/(routes)/StudioRoute';
import { NextApiRequest, NextApiResponse } from 'next';

const StudioRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        switch ( req.method ) {

            case 'GET':
                return await getStudiosRoute( req, res )

            case 'POST':
                return await createStudioRoute( req, res )

            case 'OPTIONS':
                res.setHeader( 'Allow', 'GET, POST' )
                return res.status( 204 ).end()

            default:
                return res.status( 405 ).json( { message: 'Method not allowed' } );
        }
    } catch ( error: any ) {
        return res.status( error.code ?? 500 ).json( error.message )
    }
}

export default StudioRoute
