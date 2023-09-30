import { hashPassword } from '@/lib/hash';
import { getUserByEmail, getUserByEmailAndPassword } from '@/repositories/UserRepository';
import { NextApiRequest, NextApiResponse } from 'next';

const getUserByEmailAndPasswordRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    if ( req.method === 'POST' ) {
        // TODO: authorization
        try {
            const { email, password } = req.body;
            const user = await getUserByEmailAndPassword( email, password );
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
export default getUserByEmailAndPasswordRoute;
