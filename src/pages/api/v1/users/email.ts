import { getUserByEmail } from '@/repositories/UserRepository';
import { NextApiRequest, NextApiResponse } from 'next';

const getUserByEmailRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    if ( req.method === 'POST' ) {
        // TODO: authorization
        try {
            const { email } = req.body;
            const user = await getUserByEmail( email );
            if ( !!user ) {
                res.status( 200 ).json( { user, message: 'email' } );
            } else {
                res.status( 404 ).json( { message: 'User not found' } );
            }

        }
        catch ( error ) {
            throw error
        }
    }
    res.status( 400 ).json( { message: 'Method not allowed' } )
}
export default getUserByEmailRoute;
