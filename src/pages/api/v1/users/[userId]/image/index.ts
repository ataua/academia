
import { getImageRoute, getUserImageRoute } from '@/routes/ImageRoute';
import { NextApiRequest } from 'next';
import { NextApiResponse } from 'next';

const userImageRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    if ( req.method === 'GET' ) {
        try {
            return await getUserImageRoute( req, res )
        } catch ( error: any ) {
            if ( error.code ) {
                return res.status( error.code ).json( error.message );
            }
            return res.status( 500 ).json( error );
        }
    }
    return res.status( 405 ).json( { message: 'Método não suportado.' } )
}

export default userImageRoute
