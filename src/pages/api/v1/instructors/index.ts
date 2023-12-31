import checkRole from "@/(middlewares)/checkRole";
import { getInstructorsRoute } from "@/(routes)/userRoute";
import { NextApiRequest, NextApiResponse } from "next";

const InstructorsRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        switch ( req.method ) {
            case 'GET':
                await checkRole( 'user', req, res )
                return await getInstructorsRoute( req, res );

            case 'OPTIONS':
                res.setHeader( 'Allow', 'GET' )
                return await getInstructorsRoute( req, res )
                return res.status( 204 ).end()

            default:
                return res.status( 405 ).json( 'Method not allowed' );
        }
    } catch ( error: any ) {
        return res.status( error.code || 500 ).json( error.message || error );
    }
}

export default InstructorsRoute
