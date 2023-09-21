import type { NextApiRequest, NextApiResponse } from 'next'
import { createUserRoute, getUsersRoute } from '../../../routes/userRoute'

const UsersRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    switch ( req.method ) {
        case 'GET':
            try {
                return await getUsersRoute(req,res)
            } catch ( error ) {
                return res.status( 400 ).json( { error } )
            }

        case 'POST':
            try {
                return await createUserRoute(req,res)
            } catch ( error ) {
                return res.status( 400 ).json( { error } )
            }

        case 'PUT':
            return res.status( 200 ).json( { message: 'PUT' } )

        case 'PATCH':
            return res.status( 200 ).json( { message: 'PATCH' } )

        case 'DELETE':
            return res.status( 204 ).json( { message: 'DELETE' } )

        default:
            return res.status( 405 ).json( { message: 'Method not allowed' } )
    }
}

export default UsersRoute
