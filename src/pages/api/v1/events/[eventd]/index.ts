
import Err from '@/lib/err';
import { updateEvent } from '@/repositories/EventRepository';
import { deleteEventRoute, getEventByIdRoute, updateEventRoute } from '@/routes/EventRoute';
import { NextApiRequest, NextApiResponse } from 'next';

const EventRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        switch ( req.method ) {
            case 'GET':
                return await getEventByIdRoute( req, res )
            case 'PATCH':
                return await updateEventRoute( req, res )
            case 'DELETE':
                return await deleteEventRoute( req, res )
            default:
                throw new Err( 405, 'Method not allowed' )
        }
    } catch ( error: any ) {
        if ( error.code ) {
            return res.status( error.code ).json( error.message )
        }
        return res.status( 500 ).json( error )
    }
}
export default EventRoute
