import type { NextApiRequest, NextApiResponse } from 'next'
import {
    getUserRoute,
    deleteUserRoute,
    updateUserRoute
} from '../../../../../routes/userRoute'

const UsersRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
        switch ( req.method ) {
        case 'GET':
            try {
                return await getUserRoute( req, res )
            } catch ( error ) {
                return res.status( 400 ).json( { error } )
            }

        case 'PUT':
        case 'PATCH':
            try {
                return await updateUserRoute( req, res )
            } catch ( error ) {
                return res.status( 400 ).json( { error } )
            }

        case 'DELETE':
            try {
                return await deleteUserRoute( req, res )
            } catch ( error ) {
                return res.status( 400 ).json( { error } )
            }

        default:
            return res.status( 405 ).json( { message: 'Method not allowed' } )
    }
}

export default UsersRoute
