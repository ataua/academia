import checkRole from "@/(middlewares)/checkRole";
import { updateRoleService } from "@/(services)/RoleService";
import Err from "@/(lib)/err";
import { NextApiRequest, NextApiResponse } from "next";

const rolesRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    console.log( 'roles route' )
    try {
        switch ( req.method ) {

            case 'OPTIONS':
                res.setHeader( 'Allow', 'POST' )
                return res.status( 204 ).end();

            case 'POST':
                await checkRole( 'admin', req, res )
                let { userId = '' } = req.query
                if ( typeof userId === 'object' ) userId = userId[ 0 ]
                const { role } = req.body
                const altered = await updateRoleService( userId, role );
                if ( altered ) return res.status( 200 ).json( { message: 'Role altered' } )
                return res.status( 400 ).json( { message: 'Role not altered' } )

            default:
                throw new Err( 405, 'Método inválido' );
        }
    } catch ( error: any ) {
        return res.status( error?.code || 500 ).json( error?.message || error );
    }
}

export default rolesRoute
