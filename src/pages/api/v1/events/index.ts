import { NextApiRequest, NextApiResponse } from "next";

export const EventsRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        switch ( req.method ) {
            case 'POST':
                return createEventRoute( req, res )
            case 'GET':
                return getEventsRoute( req, res )
            default:
                return res.status( 400 ).json( { message: 'Method not allowed' } )
        }
    } catch ( error: any ) {
        if ( error.code ) {
            return res.status( error.code ).json( { message: error.message } )
        }
        return res.status( 500 ).json( { message: 'Internal server error', error } )
    }
}
