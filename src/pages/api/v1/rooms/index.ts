import checkRole from '@/(middlewares)/checkRole';
import { createRoomRoute, getRoomsRoute } from '@/(routes)/RoomRoute';
import { NextApiRequest, NextApiResponse } from 'next';

const RoomsRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        switch ( req.method ) {

            case 'GET':
                await checkRole( 'user', req, res )
                return await getRoomsRoute( req, res )

            case 'POST':
                await checkRole( 'admin', req, res )
                return await createRoomRoute( req, res )

            case 'OPTIONS':
                res.setHeader( 'Allow', 'GET, POST' )
                return res.status( 204 ).end()

            default:
                return res.status( 405 ).json( { message: 'Método inválido' } );
        }
    } catch ( error: any ) {
        return res.status( error?.code || 500 ).json( error?.message || error )
    }
}
export default RoomsRoute;
