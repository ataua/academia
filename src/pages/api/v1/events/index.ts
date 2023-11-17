import { createEventRoute, getEventsRoute } from "@/routes/EventRoute";
import { NextApiRequest, NextApiResponse } from "next";

const EventsRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        switch ( req.method ) {
            case 'POST':
                return await createEventRoute( req, res )
            case 'GET':
                return await getEventsRoute( req, res )
            default:
                return res.status( 405 ).json( { message: 'Method not allowed' } )
        }
    } catch ( error: any ) {
        return res.status( error.code ?? 500 ).json( error.message )
    }
}
export default EventsRoute
