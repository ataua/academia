import type { NextApiRequest, NextApiResponse } from 'next'
import Err from '@/lib/err'
import { createUserRoute, getUsersRoute } from '@/routes/userRoute'

// export const config = {
//     api: {
//         bodyParser: true
//     }
// }

const UsersRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        switch ( req.method ) {
            case 'GET':
                return await getUsersRoute( req, res )

            case 'POST':
                return await createUserRoute( req, res )

            default:
                throw new Err( 405, 'Method not allowed' )
        }
    } catch ( error: any ) {
        if ( error.code ) {
            return res.status( error.code ).json( error.message )
        }
        return res.status( 500 ).json( error )
    }
}

export default UsersRoute
