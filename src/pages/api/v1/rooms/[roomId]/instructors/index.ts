import Err from "@/lib/err";
import { getInstructorsByRoomRoute } from "@/routes/InstructorRoomRoute";
import { NextApiRequest, NextApiResponse } from "next";

const RoomInstructorsRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        if ( req.method === 'GET' ) {
            return await getInstructorsByRoomRoute( req, res )
        }
        throw new Err( 405, 'Method not allowed' )
    } catch ( error: any ) {
        if ( error.code ) {
            return res.status( error.code ).json( error.message )
        }
        return res.status( 500 ).json( error )
    }
}
export default RoomInstructorsRoute
