import Err from "@/(lib)/err";
import { createInstructorRoomRoute, deleteInstructorRoomRoute } from "@/(routes)/InstructorRoomRoute";
import { NextApiRequest, NextApiResponse } from "next";
import checkRole from "@/(middlewares)/checkRole";

const RoomInstructorRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        switch ( req.method ) {

            case "POST":
                await checkRole( 'admin', req, res )
                return await createInstructorRoomRoute( req, res )

            case 'DELETE':
                await checkRole( 'admin', req, res )
                return await deleteInstructorRoomRoute( req, res )

            case 'OPTIONS':
                res.setHeader( 'Allow', 'DELETE, POST' )
                return res.status( 204 ).end()

            default:
                throw new Err( 405, "Método inválido" )
        }
    } catch ( error: any ) {
        throw new Err( error?.code || 500, error?.message )
    }
}
export default RoomInstructorRoute
