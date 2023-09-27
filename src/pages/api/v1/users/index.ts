import type { NextApiRequest, NextApiResponse } from 'next'
import {
    createUserRoute,
    getUsersRoute,
} from '../../../../routes/userRoute'

const UsersRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {

    switch ( req.method ) {

        case 'GET':
            try {
                return await getUsersRoute( req, res )
            } catch ( error ) {
                return res.status( 400 ).json( { error } )
            }

        case 'POST':
            try {
                return await createUserRoute( req, res )
            } catch ( error ) {
                return res.status( 400 ).json( { error } )
            }

        default:
            return res.status( 405 ).json( { message: 'Method not allowed' } )
    }
}

export default UsersRoute
