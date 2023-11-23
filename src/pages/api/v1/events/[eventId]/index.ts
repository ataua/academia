
import Err from '@/lib/err';
import { updateEvent } from '@/(repositories)/EventRepository';
import { deleteEventRoute, getEventByIdRoute, updateEventRoute } from '@/(routes)/EventRoute';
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

            case 'OPTIONS':
                res.setHeader( 'Allow', 'GET, PATCH, DELETE' )
                return res.status( 204 ).end()

            default:
                throw new Err( 405, 'Method not allowed' )
        }
    } catch ( error: any ) {
        return res.status( error?.code || 500 ).json( error?.message || error )
    }
}
export default EventRoute
