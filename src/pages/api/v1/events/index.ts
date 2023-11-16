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
        if ( error.code ) {
            return res.status( error.code ).json( error.message )
        }
        return res.status( 500 ).json( error )
    }
}
export default EventsRoute
