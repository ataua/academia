import type { NextApiRequest, NextApiResponse } from 'next'
import { createUserService } from '../../../services/UserService'
import { IUserAttributes } from '../../../types/models'

const environment = process.env.NODE_ENV

const UsersRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    switch ( req.method ) {
        case 'GET':
            return res.status( 200 ).json( { message: 'GET' } )

        case 'POST':
            try {
                const userData: IUserAttributes = req.body
                console.log( userData )

                const user = await createUserService( userData )

                return res.status( 200 ).json( { message: 'POST', user } )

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
