import checkRole from '@/(middlewares)/checkRole';
import { deleteStudioRoute, getStudioByIdRoute, updateStudioRoute } from '@/(routes)/StudioRoute';
import { NextApiRequest, NextApiResponse } from 'next';

const StudioIdRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        switch ( req.method ) {

            case 'GET':
                return await getStudioByIdRoute( req, res )

            case 'DELETE':
                await checkRole( 'admin', req, res )
                return await deleteStudioRoute( req, res )

            case 'PATCH':
                await checkRole( 'admin', req, res )
                return await updateStudioRoute( req, res )

            case 'OPTIONS':
                res.setHeader( 'Allow', 'GET, PATCH, DELETE' )
                return res.status( 204 ).end()

            default:
                return res.status( 405 ).json( { message: 'Método inválido' } );
        }
    } catch ( error: any ) {
        return res.status( error?.code || 500 ).json( error?.message || error )
    }
}

export default StudioIdRoute
