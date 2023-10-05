import { NextApiRequest, NextApiResponse } from 'next';

import { IUser } from '../types/models';
import {
    createUserService,
    getUsersService,
    updateUserService,
    getUserService,
    getUserByEmailAndPasswordService,
    getUserByEmailService,
    deleteUserService
} from '../services/UserService';

export const createUserRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        const userData: IUser = req.body
        const user = await createUserService( userData )
        if ( user ) {
            return res.status( 201 ).json( user )
        }
        return res.status( 500 ).json( { message: 'Could not create user' } )
    } catch ( error: any ) {
        if ( error.code ) {
            return res.status( error.code ).json( { message: error.message } )
        }
        return res.status( 500 ).json( { message: 'Internal server error', error } )
    }
}

export const getUserRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        let { id = 'none' } = req.query
        if ( typeof id === 'object' ) {
            id = id[ 0 ]
        }
        const user = await getUserService( id )
        if ( user ) {
            return res.status( 200 ).json( user )
        }
        return res.status( 404 ).json( { message: 'User not Found' } )
    } catch ( error: any ) {
        if ( error.code ) {
            return res.status( error.code ).json( { message: error.message } )
        }
        return res.status( 500 ).json( { message: 'Internal server error', error } )
    }
}

export const getUsersRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        const users = await getUsersService()
        return res.status( 200 ).json( users )
    } catch ( error: any ) {
        if ( error.code ) {
            return res.status( error.code ).json( { message: error.message } )
        }
        return res.status( 500 ).json( { message: 'Internal server error', error } )
    }
}

export const updateUserRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        let { id = 'none' } = req.query
        if ( typeof id === 'object' ) {
            id = id[ 0 ]
        }
        const user = await updateUserService( req.body, id )
        if ( user ) {
            return res.status( 200 ).json( user )
        }
        return res.status( 404 ).json( { message: 'User ot Found' } )
    } catch ( error: any ) {
        if ( error.code ) {
            return res.status( error.code ).json( { message: error.message } )
        }
        return res.status( 500 ).json( { message: 'Internal server error', error } )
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
            return res.status( error.code ).json( { message: error.message } )
        }
        return res.status( 500 ).json( { message: 'Internal server error', error } )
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
            return res.status( error.code ).json( { message: error.message } )
        }
        return res.status( 500 ).json( { message: 'Internal server error', error } )
    }
}


export const deleteUserRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        let { id = 'none' } = req.query
        if ( typeof id === 'object' ) {
            id = id[ 0 ]
        }
        const deleted = await deleteUserService( id )
        if ( deleted != 0 ) {
            return res.status( 204 ).json( { message: 'No Content' } )
        }
        return res.status( 404 ).json( { message: 'Not Found' } )
    } catch ( error: any ) {
        if ( error.code ) {
            return res.status( error.code ).json( { message: error.message } )
        }
        return res.status( 500 ).json( { message: 'Internal server error', error } )
    }
}
