import Err from "@/lib/err";
import { createInstructorRoomRoute, deleteInstructorRoomRoute } from "@/(routes)/InstructorRoomRoute";
import { NextApiRequest, NextApiResponse } from "next";

export const InstructorRoomRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        switch ( req.method ) {
            case "POST":
                return await createInstructorRoomRoute( req, res )

            case 'DELETE':
                return await deleteInstructorRoomRoute( req, res )

            case 'OPTIONS':
                res.setHeader( 'Allow', 'POST, DELETE' )
                return res.status( 204 ).end()

            default:
                throw new Err( 405, "Method not allowed" )
        }
    } catch ( error: any ) {
        if ( error?.code ) throw error;
        else throw new Err( 500, error?.message )
    }
}
