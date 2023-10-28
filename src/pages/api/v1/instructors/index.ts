import { createInstructorRoute, getInstructorsRoute } from '@/routes/InstructorRoute';
import { NextApiRequest, NextApiResponse } from 'next';

const InstructorsRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        switch ( req.method ) {

            case 'GET':
                return await getInstructorsRoute( req, res )

            case 'POST':
                return await createInstructorRoute( req, res )

            default:
                return res.status( 405 ).json( { message: 'Method not allowed' } );
        }
    } catch ( error: any ) {
        if ( error.code ) {
            return res.status( error.code ).json( error.message )
        }
        return res.status( 500 ).json( error )
    }
}
export default InstructorsRoute;
