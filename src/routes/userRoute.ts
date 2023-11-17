import { NextApiRequest, NextApiResponse } from 'next';
import {
    createUserService,
    getUsersService,
    updateUserService,
    getUserService,
    getUserImageService,
    getUserByEmailAndPasswordService,
    getUserByEmailService,
    deleteUserService
} from '../services/UserService';

export const createUserRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        const user = await createUserService( req.body )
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

export const getUserImageRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        let { userId = 'none' } = req.query
        if ( typeof userId === 'object' ) {
            userId = userId[ 0 ]
        }
        const user = await getUserImageService( userId )

        // @ts-ignore
        const { image } = user
        if ( image ) {
            res.setHeader( 'Content-Type', 'image/webp' )
            res.setHeader( 'Content-Disposition', `inline; filename="${ image.get( 'name' ) }.webp"` )
            return res.status( 200 ).send( image )
        }
        return res.status( 404 ).json( { message: 'Not Found' } )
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
