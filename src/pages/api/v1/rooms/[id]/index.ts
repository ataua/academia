import { deleteRoomRoute, getRoomByIdRoute, updateRoomRoute } from '@/routes/RoomRoute';
import { deleteRoomService, getRoomByIdService, updateRoomService } from '@/services/RoomService';
import { NextApiRequest, NextApiResponse } from 'next';

const RoomsIdRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        switch ( req.method ) {
            case 'GET':
                return await getRoomByIdRoute( req, res )

            case 'PATCH':
                return await updateRoomRoute( req, res )

            case 'DELETE':
                return await deleteRoomRoute( req, res )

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
export default RoomsIdRoute;
