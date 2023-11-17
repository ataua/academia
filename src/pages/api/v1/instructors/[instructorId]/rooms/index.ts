import Err from "@/lib/err"
import { getRoomsByInstructorRoute } from "@/routes/InstructorRoomRoute"
import { NextApiRequest, NextApiResponse } from "next"

const InstructorRoomsRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        if ( req.method === 'GET' ) {
            return await getRoomsByInstructorRoute( req, res )
        }
        throw new Err( 405, 'Method not allowed' )
    } catch ( error: any ) {
        return res.status( error.code ?? 500 ).json( error.message )
    }
}
export default InstructorRoomsRoute
