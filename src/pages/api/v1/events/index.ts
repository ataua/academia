import Err from "@/(lib)/err";
import { createEventRoute, getEventsRoute } from "@/(routes)/EventRoute";
import { NextApiRequest, NextApiResponse } from "next";
import checkRole from "@/(middlewares)/checkRole";

const EventsRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        switch ( req.method ) {
            case 'POST':
                await checkRole( 'instructor', req, res )
                return await createEventRoute( req, res )

            case 'GET':
                await checkRole( 'user', req, res )
                return await getEventsRoute( req, res )

            case 'OPTIONS':
                res.setHeader( 'Allow', 'POST, GET' )
                return res.status( 204 ).end()

            default:
                throw new Err( 405, 'Método inválido' )
        }
    } catch ( error: any ) {
        return res.status( error?.code || 500 ).json( error?.message || error )
    }
}
export default EventsRoute
