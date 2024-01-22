import Err from '@/(lib)/err';
import { getUserByEmailAndPasswordService, getUserByEmailService } from '@/(services)/UserService';
import { NextApiRequest, NextApiResponse } from 'next';

const GetUserByEmailRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        switch ( req.method ) {
            case 'POST':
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
                    throw new Err( 404, 'Não encontrado' );
                }

            case 'OPTIONS':
                res.setHeader( 'Allow', 'POST' )
                return res.status( 204 ).end()

            default:
                throw new Err( 405, 'Método inválido' )
        }
    } catch ( error: any ) {
        return res.status( error?.code || 500 ).json( error?.message || error )
    }
}

export default GetUserByEmailRoute;
