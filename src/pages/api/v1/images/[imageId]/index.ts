import Err from "@/(lib)/err";
import { deleteImageRoute, getImageRoute, updateImageRoute } from "@/(routes)/ImageRoute";
import { NextApiRequest, NextApiResponse } from "next";
import checkRole from "@/(middlewares)/checkRole";

const imageRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        switch ( req.method ) {
            case 'GET':
                return await getImageRoute( req, res )

            case 'DELETE':
                await checkRole( 'user', req, res )
                return await deleteImageRoute( req, res )

            case 'PATCH':
                await checkRole( 'user', req, res )
                return await updateImageRoute( req, res )

            case 'OPTIONS':
                res.setHeader( 'Allow', 'GET, PATCH, DELETE' )
                return res.status( 204 ).end()

            default:
                throw new Err( 405, 'Método inválido' )
        }
    } catch ( error: any ) {
        return res.status( error?.code || 500 ).json( error?.message || error )
    }
}

export default imageRoute
