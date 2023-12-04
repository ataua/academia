import checkRole from '@/(middlewares)/checkRole';
import { getEventsByInstructorIdRoute } from '@/(routes)/EventRoute';
import { NextApiRequest, NextApiResponse } from 'next';

const InstructorRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        switch ( req.method ) {
            case 'GET':
                await checkRole( 'instructor', req, res )
                return await getEventsByInstructorIdRoute( req, res )

            case 'OPTIONS':
                res.setHeader( 'Allow', 'GET' )
                return res.status( 204 ).end()

            default:
                return res.status( 405 ).json( { message: 'Método inválido' } );
        }
    } catch ( error: any ) {
        return res.status( error?.code || 500 ).json( error?.message || error )
    }
}
export default InstructorRoute;
