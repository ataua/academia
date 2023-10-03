import { createRoomService, getRoomsService } from '@/services/RoomService';
import { NextApiRequest, NextApiResponse } from 'next';

const RoomsRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        switch ( req.method ) {
            case 'GET':
                return res.status( 200 ).json( await getRoomsService() );
            case 'POST':
                return res.status( 200 ).json( await createRoomService( req.body ) );
            default:
                return res.status( 405 ).json( { message: 'Method not allowed' } );
        }
    } catch ( error ) {
        throw error
    }
}
export default RoomsRoute;
