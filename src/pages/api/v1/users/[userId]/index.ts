import type { NextApiRequest, NextApiResponse } from 'next'
import {
    getUserRoute,
    deleteUserRoute,
    updateUserRoute
} from '@/(routes)/userRoute'
import Err from '@/(lib)/err'
import checkRole from '@/(middlewares)/checkRole'

const UsersIdRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        switch ( req.method ) {
            case 'GET':
                return await getUserRoute( req, res )

            case 'PATCH':
                await checkRole( 'user', req, res )
                return await updateUserRoute( req, res )

            case 'DELETE':
                await checkRole( 'user', req, res )
                return await deleteUserRoute( req, res )

            case 'OPTIONS':
                res.setHeader( 'Allow', 'GET, PATCH, DELETE' )
                return res.status( 204 ).end()

            default:
                throw new Err( 405, 'Método inválido' )
        }
    } catch ( error: any ) {
        return res.status( error?.code || 500 ).json( error?.message || error )
    }
}

export default UsersIdRoute
