import Err from '@/lib/err';
import { getUserByEmailAndPasswordService, getUserByEmailService } from '@/services/UserService';
import { NextApiRequest, NextApiResponse } from 'next';

const GetUserByEmailRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        if ( req.method === 'POST' ) {
            // TODO: authorization
            const { email, password } = req.body;
            let user
            if ( password ) {
                user = await getUserByEmailAndPasswordService( email, password );
            } else {
                user = await getUserByEmailService( email );
            }
            if ( !!user ) {
                return res.status( 200 ).json( user );
            } else {
                throw new Err( 404, 'User not found' );
            }
        } else {
            throw new Err( 405, 'Method not allowed' )
        }
    } catch ( error: any ) {
        if ( error.code ) {
            return res.status( error.code ).json( error.message )
        }
        return res.status( 500 ).json( error )
    }
}
export default GetUserByEmailRoute;
