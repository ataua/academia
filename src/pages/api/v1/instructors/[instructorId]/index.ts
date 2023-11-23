import { deleteInstructorRoute, getInstructorByIdRoute, updateInstructorRoute } from '@/(routes)/InstructorRoute';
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

            case 'OPTIONS':
                res.setHeader( 'Allow', 'GET, PATCH, DELETE' )
                return res.status( 204 ).end()

            default:
                return res.status( 405 ).json( { message: 'Method not allowed' } );
        }
    } catch ( error: any ) {
        return res.status( error?.code || 500 ).json( error?.message || error )
    }
}
export default InstructorRoute;
