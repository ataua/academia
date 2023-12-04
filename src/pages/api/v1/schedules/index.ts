import Err from "@/(lib)/err";
import { createScheduleRoute, getSchedulesRoute } from "@/(routes)/ScheduleRoute";
import { NextApiRequest, NextApiResponse } from "next";
import checkRole from "@/(middlewares)/checkRole";

const schedulesRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        switch ( req.method ) {
            case 'POST':
                await checkRole( 'user', req, res )
                return await createScheduleRoute( req, res )

            case 'GET':
                await checkRole( 'user', req, res )
                return await getSchedulesRoute( req, res )

            case 'OPTIONS':
                res.setHeader( 'Allow', 'GET, POST' )
                return res.status( 204 ).end()

            default:
                throw new Err( 405, 'Método inválido' )
        }
    } catch ( error: any ) {
        return res.status( error?.code || 500 ).json( error?.message || error )
    }
}

export default schedulesRoute
