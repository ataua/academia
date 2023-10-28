import { createRoomRoute, getRoomsRoute } from '@/routes/RoomRoute';
import { NextApiRequest, NextApiResponse } from 'next';

const RoomsRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        switch ( req.method ) {

            case 'GET':
                return await getRoomsRoute( req, res )

            case 'POST':
                return await createRoomRoute( req, res )

            default:
                return res.status( 405 ).json( { message: 'Method not allowed' } );
        }
    } catch ( error: any ) {
        if ( error.code ) {
            return res.status( error.code ).json( error.message )
        }
        return res.status( 500 ).json( error )
    }
}
export default RoomsRoute;
