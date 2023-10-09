import Err from "@/lib/err"
import { getRoomsByInstructorRoute } from "@/routes/InstructorRoomRoute"
import { NextApiRequest, NextApiResponse } from "next"

const InstructorRoomsRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        if (req.method === 'GET'){
            return await getRoomsByInstructorRoute( req, res )
        }
        throw new Err(405, 'Method not allowed')
    } catch ( error: any ) {
        if ( error.code ) {
            return res.status( error.code ).json( error )
        }
        return res.status( 500 ).json( { message: 'Internal server error', error } )
    }
}
export default InstructorRoomsRoute
