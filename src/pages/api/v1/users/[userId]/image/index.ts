
import { getImageRoute } from '@/routes/ImageRoute';
import { NextApiRequest } from 'next';
import { NextApiResponse } from 'next';

const userImageRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        return await getImageRoute( req, res )
    } catch ( error: any ) {
        if ( error.code ) {
            return res.status( error.code ).json( error.message );
        }
        return res.status( 500 ).json( error );
    }
}

export default userImageRoute
