import { deleteInstructorRoute, getInstructorByIdRoute, updateInstructorRoute } from '@/routes/InstructorRoute';
import { NextApiRequest, NextApiResponse } from 'next';

const InstructorRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        switch ( req.method ) {
            case 'GET':
                return await getInstructorByIdRoute( req, res )

            case 'PATCH':
                return await updateInstructorRoute( req, res )

            case 'DELETE':
                return await deleteInstructorRoute( req, res )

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
export default InstructorRoute;
