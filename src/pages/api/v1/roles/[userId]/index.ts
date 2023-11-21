import { updateRoleService } from "@/(services)/RoleService";
import { NextApiRequest, NextApiResponse } from "next";

export const rolesRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        switch ( req.method ) {

            case 'OPTIONS':
                res.setHeader( 'Allow', 'POST' )
                return res.status( 204 ).end();
            case 'POST':
                const ok = await updateRoleService( req.query.userId as string, req.body.role );
                if ( ok ) return res.status( 200 ).end();
                return res.status( 400 ).end();
        }
    } catch ( error: any ) {
        return res.status( error.code || 500 ).json( { error: error.message } );
    }
}
