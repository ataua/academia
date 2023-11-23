import Err from "@/lib/err";
import { getInstructorsByRoomRoute } from "@/(routes)/InstructorRoomRoute";
import { NextApiRequest, NextApiResponse } from "next";

const RoomInstructorsRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        switch ( req.method ) {
            case 'GET':
                return await getInstructorsByRoomRoute( req, res )

            case 'OPTIONS':
                res.setHeader( 'Allow', 'GET' )
                return res.status( 204 ).end()

            default:
                throw new Err( 405, 'Method not allowed' )
        }
    } catch ( error: any ) {
        return res.status( error?.code || 500 ).json( error?.message || error )
    }
}
export default RoomInstructorsRoute
