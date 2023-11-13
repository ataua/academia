import { NextApiRequest, NextApiResponse } from 'next';
import {
    createUserService,
    getUsersService,
    updateUserService,
    getUserService,
    getUserByEmailAndPasswordService,
    getUserByEmailService,
    deleteUserService
} from '../services/UserService';
import sharp from 'sharp';
import { promises as fs } from 'fs'
import formidable, { Fields, Files } from 'formidable'

interface IFields extends Fields<"name" | "lastName" | "email" | "whatsapp" | "password" | "description"> { }
interface IFiles extends Files<"image"> { }

export const createUserRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        const form = formidable( { allowEmptyFiles: true } );
        const { fields, files } = await new Promise<{ fields: IFields, files: IFiles }>( ( resolve, reject ) => {
            form.parse( req, ( err, fields: IFields, files: IFiles ) => {
                if ( err ) {
                    console.log( err )
                    reject( err )
                };
                resolve( { fields, files } );
            } );
        } );

        const [ name = '', lastName = '', email = '', whatsapp = '', password = '', description = '', img ] = [
            fields.name?.[ 0 ], fields.lastName?.[ 0 ], fields.email?.[ 0 ], fields.whatsapp?.[ 0 ], fields.password?.[ 0 ], fields.description?.[ 0 ], files.image?.[ 0 ]
        ]
        const getImage = async () => {
            if ( img ) {
                const fileBuffer = await fs.readFile( img.filepath );
                return await sharp( fileBuffer )
                    .resize( { width: 120, height: 120, fit: 'outside' } )
                    .webp()
                    .toBuffer()
            }
            return null
        }
        const image = await getImage()
        console.log( image )
        const user = await createUserService( {
            name,
            lastName,
            email,
            whatsapp,
            password,
            description,
            ...( !!image && { image } ),
        } )
        if ( user ) {
            return res.status( 201 ).json( user )
        }
        return res.status( 500 ).json( { error: 'Could not create user' } )

    } catch ( error: any ) {
        return res.status( 500 ).json( error.message )
    }
}

export const getUserRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        let { userId = 'none' } = req.query
        if ( typeof userId === 'object' ) {
            userId = userId[ 0 ]
        }
        const user = await getUserService( userId )
        if ( user ) {
            return res.status( 200 ).json( user )
        }
        return res.status( 404 ).json( { message: 'User not Found' } )
    } catch ( error: any ) {
        if ( error.code ) {
            return res.status( error.code ).json( error.message )
        }
        return res.status( 500 ).json( error.message )
    }
}

export const getUsersRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        const users = await getUsersService()
        return res.status( 200 ).json( users )
    } catch ( error: any ) {
        if ( error.code ) {
            return res.status( error.code ).json( error.message )
        }
        return res.status( 500 ).json( error )
    }
}

export const updateUserRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        let { userId = 'none' } = req.query
        if ( typeof userId === 'object' ) {
            userId = userId[ 0 ]
        }
        const user = await updateUserService( req.body, userId )
        if ( user ) {
            return res.status( 200 ).json( user )
        }
        return res.status( 404 ).json( { message: 'User not Found' } )
    } catch ( error: any ) {
        if ( error.code ) {
            return res.status( error.code ).json( error.message )
        }
        return res.status( 500 ).json( error )
    }
}

export const getUserByEmailAndPasswordRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        const { email, password } = req.body
        const user = await getUserByEmailAndPasswordService( email, password )
        if ( user ) {
            return res.status( 200 ).json( user )
        }
    } catch ( error: any ) {
        if ( error.code ) {
            return res.status( error.code ).json( error.message )
        }
        return res.status( 500 ).json( error )
    }
}

export const getUserByEmailRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        const { email } = req.body
        const user = await getUserByEmailService( email )
        if ( user ) {
            return res.status( 200 ).json( user )
        }
        return res.status( 404 ).json( { message: 'Not Found' } )
    } catch ( error: any ) {
        if ( error.code ) {
            return res.status( error.code ).json( error.message )
        }
        return res.status( 500 ).json( error )
    }
}


export const deleteUserRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        let { userId = 'none' } = req.query
        if ( typeof userId === 'object' ) {
            userId = userId[ 0 ]
        }
        const deleted = await deleteUserService( userId )
        if ( deleted != 0 ) {
            return res.status( 204 ).json( { message: 'No Content' } )
        }
        return res.status( 404 ).json( { message: 'Not Found' } )
    } catch ( error: any ) {
        if ( error.code ) {
            return res.status( error.code ).json( error.message )
        }
        return res.status( 500 ).json( error )
    }
}
