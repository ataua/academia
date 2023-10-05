import type { NextApiRequest, NextApiResponse } from 'next'
import {
    getUserRoute,
    deleteUserRoute,
    updateUserRoute
} from '@/routes/userRoute'
import Err from '@/lib/err'

const UsersIdRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        switch ( req.method ) {
            case 'GET':
                return await getUserRoute( req, res )

            case 'PATCH':
                return await updateUserRoute( req, res )

            case 'DELETE':
                return await deleteUserRoute( req, res )

            default:
                throw new Err( 405, 'Method not allowed' )
        }
    } catch ( error: any ) {
        if ( error.code ) {
            return res.status( error.code ).json( { message: error.message } )
        }
        return res.status( 500 ).json( { message: 'Internal server error', error } )
    }
}

export default UsersIdRoute
