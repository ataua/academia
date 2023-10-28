import Err from "@/lib/err";
import { createScheduleRoute, getSchedulesRoute } from "@/routes/ScheduleRoute";
import { NextApiRequest, NextApiResponse } from "next";

const schedulesRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        switch ( req.method ) {
            case 'POST':
                return await createScheduleRoute( req, res )
            case 'GET':
                return await getSchedulesRoute( req, res )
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

export default schedulesRoute
