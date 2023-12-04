import Err from "@/(lib)/err";
import {
    deleteScheduleRoute,
    getSchedulesRoute,
    updateScheduleRoute
} from "@/(routes)/ScheduleRoute";
import { NextApiRequest, NextApiResponse } from "next";
import checkRole from "@/(middlewares)/checkRole";

const scheduleRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        switch ( req.method ) {
            case 'PATCH':
                await checkRole( 'user', req, res )
                return await updateScheduleRoute( req, res )

            case 'GET':
                await checkRole( 'user', req, res )
                return await getSchedulesRoute( req, res )

            case 'DELETE':
                await checkRole( 'user', req, res )
                return await deleteScheduleRoute( req, res )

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

export default scheduleRoute
