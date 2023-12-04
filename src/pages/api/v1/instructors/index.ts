import Err from '@/(lib)/err';
import { createInstructorRoute, getInstructorsRoute } from '@/(routes)/InstructorRoute';
import { NextApiRequest, NextApiResponse } from 'next';
import checkRole from '@/(middlewares)/checkRole';

const InstructorsRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        switch ( req.method ) {

            case 'GET':
                await checkRole( 'user', req, res )
                return await getInstructorsRoute( req, res )

            case 'POST':
                await checkRole( 'user', req, res )
                return await createInstructorRoute( req, res )

            case 'OPTIONS':
                res.setHeader( 'Allow', 'GET, POST' )
                return res.status( 204 ).end()

            default:
                throw new Err( 405, 'Método inválido' )
        }
    } catch ( error: any ) {
        return res.status( error?.code || 500 ).json( error?.message || error )
    }
}
export default InstructorsRoute;
