import Err from "@/lib/err";
import {
    deleteScheduleRoute,
    getSchedulesRoute,
    updateScheduleRoute
} from "@/routes/ScheduleRoute";
import { NextApiRequest, NextApiResponse } from "next";

const scheduleRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        switch ( req.method ) {
            case 'PATCH':
                return await updateScheduleRoute( req, res )
            case 'GET':
                return await getSchedulesRoute( req, res )
            case 'DELETE':
                return await deleteScheduleRoute( req, res )
            default:
                throw new Err( 405, 'Method not allowed' )
        }
    } catch ( error: any ) {
        return res.status( error.code ?? 500 ).json( error.message )
    }
}

export default scheduleRoute
