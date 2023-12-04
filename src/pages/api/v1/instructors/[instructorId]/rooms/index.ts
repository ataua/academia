import Err from "@/(lib)/err"
import { getRoomsByInstructorRoute } from "@/(routes)/InstructorRoomRoute"
import { NextApiRequest, NextApiResponse } from "next"
import checkRole from "@/(middlewares)/checkRole"

const InstructorRoomsRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        switch ( req.method ) {
            case 'GET':
                await checkRole( 'user', req, res )
                return await getRoomsByInstructorRoute( req, res )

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
export default InstructorRoomsRoute
