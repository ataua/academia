
import Err from '@/(lib)/err';
import { updateEvent } from '@/(repositories)/EventRepository';
import { deleteEventRoute, getEventByIdRoute, updateEventRoute } from '@/(routes)/EventRoute';
import { NextApiRequest, NextApiResponse } from 'next';
import checkRole from '@/(middlewares)/checkRole';

const EventRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        switch ( req.method ) {
            case 'GET':
                await checkRole( 'user', req, res )
                return await getEventByIdRoute( req, res )

            case 'PATCH':
                await checkRole( 'instructor', req, res )
                return await updateEventRoute( req, res )

            case 'DELETE':
                await checkRole( 'instructor', req, res )
                return await deleteEventRoute( req, res )

            case 'OPTIONS':
                res.setHeader( 'Allow', 'GET, PATCH, DELETE' )
                return res.status( 204 ).end()

            default:
                throw new Err( 405, 'Método inválido' )
        }
    } catch ( error: any ) {
        return res.status( error?.code || 500 ).json( error?.message || error )
    }
}
export default EventRoute
