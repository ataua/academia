import Err from "@/lib/err";
import { createImageRoute } from "@/routes/CreateImageRoute";
import { NextApiRequest, NextApiResponse } from "next";

export const config = {
    api: {
        bodyParser: false
    }
}

const imagesRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        if ( req.method == 'POST' ) {
            return await createImageRoute( req, res )
        }
        throw new Err( 405, 'Method not allowed' )
    } catch ( error: any ) {
        return res.status( error.code ?? 500 ).json( error )
    }
}
export default imagesRoute
