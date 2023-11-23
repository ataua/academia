import Err from '@/lib/err';
import { createInstructorRoute, getInstructorsRoute } from '@/(routes)/InstructorRoute';
import { NextApiRequest, NextApiResponse } from 'next';

const InstructorsRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        switch ( req.method ) {

            case 'GET':
                return await getInstructorsRoute( req, res )

            case 'POST':
                return await createInstructorRoute( req, res )

            case 'OPTIONS':
                res.setHeader( 'Allow', 'GET, POST' )
                return res.status( 204 ).end()

            default:
                throw new Err( 405, 'Method not allowed' )
        }
    } catch ( error: any ) {
        return res.status( error?.code || 500 ).json( error?.message || error )
    }
}
export default InstructorsRoute;
