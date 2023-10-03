import { deleteRoomService, getRoomService, updateRoomService } from '@/services/RoomService';
import { NextApiRequest, NextApiResponse } from 'next';

const RoomsIdRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        let { id } = req.query
        if ( !id ) {
            return res.status( 400 ).json( { message: 'Id is necessary' } )
        }
        if ( typeof id === 'object' ) {
            id = id[ 0 ]
        }

        switch ( req.method ) {
            case 'GET':
                const room = await getRoomService( parseInt( id ) )
                if ( room ) {
                    return res.status( 200 ).json( room )
                }
                return res.status( 404 ).json( { message: 'Room not found' } )

            case 'PATCH':
                const updated = await updateRoomService( parseInt( id ), req.body )
                if ( updated ) {
                    return res.status( 200 ).json( updated )
                }
                return res.status( 404 ).json( { message: 'Room not found' } )

            case 'DELETE':
                const deleted = await deleteRoomService( parseInt( id ) )
                if ( deleted !== 0 ) {
                    return res.status( 204 ).json( { message: 'No Content' } )
                }
                return res.status( 404 ).json( { message: 'Room not found' } )

            default:
                return res.status( 405 ).json( { message: 'Method not allowed' } );
        }
    } catch ( error ) {
        throw error
    }
}
export default RoomsIdRoute;
