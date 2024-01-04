import Err from "@/(lib)/err";
import checkRole from "@/(middlewares)/checkRole";
import {
    createUserEventRoute,
    deleteUserEventRoute,
    updateUserEventIsPresentRoute
} from "@/(routes)/userRoute";
import { NextApiRequest, NextApiResponse } from "next";

const UserEventsRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        switch ( req.method ) {
            case 'POST':
                await checkRole( 'user', req, res )
                return await createUserEventRoute( req, res )

            case 'PATCH':
                await checkRole( 'instructor', req, res )
                return await updateUserEventIsPresentRoute( req, res )

            case 'DELETE':
                await checkRole( 'user', req, res )
                return await deleteUserEventRoute( req, res )

            case 'OPTIONS':
                res.setHeader( 'Allow', 'DELETE, POST, PATCH' )
                return res.status( 204 ).end()

            default:
                throw new Err( 405, 'Método inválido' )
        }
    } catch ( error: any ) {
        return res.status( error?.code || 500 ).json( error?.message || error )
    }
}

export default UserEventsRoute
