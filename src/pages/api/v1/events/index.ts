import Err from "@/lib/err";
import { createEventRoute, getEventsRoute } from "@/(routes)/EventRoute";
import { NextApiRequest, NextApiResponse } from "next";

const EventsRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        switch ( req.method ) {
            case 'POST':
                return await createEventRoute( req, res )

            case 'GET':
                return await getEventsRoute( req, res )

            case 'OPTIONS':
                res.setHeader( 'Allow', 'POST, GET' )
                return res.status( 204 ).end()

            default:
                throw new Err( 405, 'Method not allowed' )
        }
    } catch ( error: any ) {
        return res.status( error?.code || 500 ).json( error?.message || error )
    }
}
export default EventsRoute
