import Err from "@/lib/err";
import { createInstructorRoomRoute, deleteInstructorRoomRoute } from "@/(routes)/InstructorRoomRoute";
import { NextApiRequest, NextApiResponse } from "next";

const RoomInstructorRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        switch ( req.method ) {

            case "POST":
                return await createInstructorRoomRoute( req, res )

            case 'DELETE':
                return await deleteInstructorRoomRoute( req, res )

            case 'OPTIONS':
                res.setHeader( 'Allow', 'DELETE, POST' )
                return res.status( 204 ).end()

            default:
                throw new Err( 405, "Method not allowed" )
        }
    } catch ( error: any ) {
        throw new Err( error?.code || 500, error?.message )
    }
}
export default RoomInstructorRoute
