import checkRole from '@/(middlewares)/checkRole';
import { createStudioRoute, getStudiosRoute } from '@/(routes)/StudioRoute';
import { NextApiRequest, NextApiResponse } from 'next';

const StudioRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        switch ( req.method ) {

            case 'GET':
                const r = await checkRole( 'user', req, res )
                return await getStudiosRoute( req, r )

            case 'POST':
                const r = await checkRole( 'admin', req, res )
                return await createStudioRoute( req, r )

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
