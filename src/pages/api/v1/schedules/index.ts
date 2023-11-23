import Err from "@/lib/err";
import { createScheduleRoute, getSchedulesRoute } from "@/(routes)/ScheduleRoute";
import { NextApiRequest, NextApiResponse } from "next";

const schedulesRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        switch ( req.method ) {
            case 'POST':
                return await createScheduleRoute( req, res )

            case 'GET':
                return await getSchedulesRoute( req, res )

            case 'OPTIONS':
                res.setHeader( 'Allow', 'GET, POST' )
                return res.status( 204 ).end()

            default:
                throw new Err( 405, 'Method not allowed' )
        }
    } catch ( error: any ) {
        return res.status( error?.code || 500 ).json( error?.message || error )
    }
}

export default schedulesRoute
