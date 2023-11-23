import type { NextApiRequest, NextApiResponse } from 'next'
import {
    getUserRoute,
    deleteUserRoute,
    updateUserRoute
} from '@/(routes)/userRoute'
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

            case 'OPTIONS':
                res.setHeader( 'Allow', 'GET, PATCH, DELETE' )
                return res.status( 204 ).end()

            default:
                throw new Err( 405, 'Method not allowed' )
        }
    } catch ( error: any ) {
        return res.status( error?.code || 500 ).json( error?.message || error )
    }
}

export default UsersIdRoute
