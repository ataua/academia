import checkRole from "@/(middlewares)/checkRole"
import { NextApiRequest, NextApiResponse } from "next"
import { UserModel } from "@/(models)/UserModel";
import { hashPassword } from "@/(lib)/hash";
import { IRole, IUser } from "@/(types)/models";

const InsertDbRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        await checkRole( 'admin', req, res )
        const data = await Promise.all( req.body.map( async ( entry: { [ key: string ]: string } ) => {
            if ( !entry ) { return false }
            const { name, lastName, whatsapp, email, rawPassword } = entry
            if ( !name || !lastName || !whatsapp || !email || !rawPassword ) { return }
            const line = await hashPassword( rawPassword ).then( p => ( {
                name,
                lastName,
                whatsapp,
                email,
                password: p,
            } as IUser ) )
            return line
        } ) ).then( data => data.filter( Boolean ) )
        for ( let i = 0; i < data.length; i += 20 ) {
            await UserModel.bulkCreate( data.slice( i, i + 30 ), { ignoreDuplicates: true } );
        }
        return res.status( 200 ).json( { message: 'Dados inseridos corretamente' } );
    } catch ( error: any ) {
        return res.status( error.code || error.status || 500 ).json( { error: error.message } )
    }
}

export default InsertDbRoute
