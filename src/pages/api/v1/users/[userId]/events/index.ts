import Err from "@/(lib)/err";
import checkRole from "@/(middlewares)/checkRole";
import { getUserEventsRoute } from "@/(routes)/userRoute";
import { NextApiRequest, NextApiResponse } from "next";

const UserEventsRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        switch ( req.method ) {
            case 'GET':
                await checkRole( 'user', req, res )
                return await getUserEventsRoute( req, res )

            case 'OPTIONS':
                res.setHeader( 'Allow', 'GET' )
                return res.status( 204 ).end()

            default:
                throw new Err( 405, 'Método inválido' )
        }
    } catch ( error: any ) {
        return res.status( error?.code || 500 ).json( error?.message || error )
    }
}

export default UserEventsRoute
