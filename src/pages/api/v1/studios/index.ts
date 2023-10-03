import { createStudioService, getStudiosService } from '@/services/StudioService';
import { NextApiRequest, NextApiResponse } from 'next';

const StudioRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    switch ( req.method ) {
        case 'GET':
            const studios = await getStudiosService()
            return res.status( 200 ).json( studios )
        case 'POST':
            const studio = await createStudioService( req.body )
            if ( studio ) {
                return res.status( 201 ).json( studio )
            }
        default:
            return res.status( 405 ).json( { message: 'Method not allowed' } );
    }
}

export default StudioRoute
