
import Err from '@/lib/err';
import { getUserImageRoute } from '@/routes/userRoute';
import { NextApiRequest } from 'next';
import { NextApiResponse } from 'next';

const userImageRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        switch ( req.method ) {
            case 'GET':
                return await getUserImageRoute( req, res )

                case 'OPTIONS':
                    res.setHeader( 'Allow', 'GET' )
                    return res.status( 204 ).end()
                    
            default:
                throw new Err( 405, 'Method not allowed.' )
        }
    } catch ( error: any ) {
        return res.status( error.code ?? 500 ).json( error.message );
    }
}

export default userImageRoute
