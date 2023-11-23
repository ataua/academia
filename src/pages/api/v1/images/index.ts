import Err from "@/lib/err";
import { createImageRoute } from "@/(routes)/CreateImageRoute";
import { NextApiRequest, NextApiResponse } from "next";

export const config = {
    api: {
        bodyParser: false
    }
}

const imagesRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        switch ( req.method ) {
            case 'POST':
                return await createImageRoute( req, res )

            case 'OPTIONS':
                res.setHeader( 'Allow', 'POST' )
                return res.status( 204 ).end()

            default:
                throw new Err( 405, 'Method not allowed' )
        }
    } catch ( error: any ) {
        return res.status( error?.code || 500 ).json( error?.message || error )
    }
}
export default imagesRoute
