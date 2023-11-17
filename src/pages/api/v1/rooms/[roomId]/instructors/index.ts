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
        return res.status( error.code ?? 500 ).json( error.message )
    }
}
export default RoomInstructorsRoute
