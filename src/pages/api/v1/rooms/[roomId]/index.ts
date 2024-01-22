import checkRole from '@/(middlewares)/checkRole';
import { deleteRoomRoute, getRoomByIdRoute, updateRoomRoute } from '@/(routes)/RoomRoute';
import { deleteRoomService, getRoomByIdService, updateRoomService } from '@/(services)/RoomService';
import { NextApiRequest, NextApiResponse } from 'next';

const RoomRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        switch ( req.method ) {
            case 'GET':
                return await getRoomByIdRoute( req, res )

            case 'PATCH':
                await checkRole( 'admin', req, res )
                return await updateRoomRoute( req, res )

            case 'DELETE':
                await checkRole( 'admin', req, res )
                return await deleteRoomRoute( req, res )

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
export default RoomRoute;
