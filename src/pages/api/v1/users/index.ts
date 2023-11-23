import type { NextApiRequest, NextApiResponse } from 'next'
import Err from '@/lib/err'
import { createUserRoute, getUsersRoute } from '@/(routes)/userRoute'

const UsersRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        switch ( req.method ) {
            case 'GET':
                return await getUsersRoute( req, res )

            case 'POST':
                return await createUserRoute( req, res )

            case 'OPTIONS':
                res.setHeader( 'Allow', 'GET, POST' )
                return res.status( 204 ).end()

            default:
                throw new Err( 405, 'Method not allowed' )
        }
    } catch ( error: any ) {
        return res.status( error?.code || 500 ).json( error?.message || error )
    }
}

export default UsersRoute
