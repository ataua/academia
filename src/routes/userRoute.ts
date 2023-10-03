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
            return res.status( 201 ).json( { user } )
        }
        return res.status( 400 ).json( { message: 'Bad Request' } )
    }
    catch ( error ) {
        throw error
    }
}

export const getUserRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        let { id = '' } = req.query
        if ( typeof id === 'object' ) {
            id = id[ 0 ]
        }
        const user = await getUserService( id )
        if ( user ) {
            return res.status( 200 ).json( { user } )
        }
        return res.status( 404 ).json( { message: 'Not Found' } )
    } catch ( error ) {
        throw error
    }
}

export const getUsersRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        const users = await getUsersService()
        if ( users?.length ) {
            return res.status( 200 ).json( users )
        }
        return res.status( 404 ).json( { message: 'Not Found' } )
    }
    catch ( error ) {
        throw error
    }
}

export const updateUserRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        let { id } = req.query
        if ( typeof id === 'object' ) {
            id = id[ 0 ]
        }
        if ( id ) {
            const user = await updateUserService( req.body, id )
            if ( user ) {
                return res.status( 200 ).json( user )
            }
            return res.status( 404 ).json( { message: 'Not Found' } )
        }
        return res.status( 400 ).json( { message: 'Id is necessary' } )
    } catch ( error ) {
        throw error
    }
}

export const getUserByEmailAndPasswordRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        const { email, password } = req.body
        const user = await getUserByEmailAndPasswordService( email, password )
        if ( user ) {
            return res.status( 200 ).json( user )
        }
    } catch ( error ) {
        throw error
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
    } catch ( error ) {
        throw error
    }
}


export const deleteUserRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        let { id = '' } = req.query
        if ( typeof id === 'object' ) {
            id = id[ 0 ]
        }
        const deleted = await deleteUserService( id )
        if ( deleted != 0 ) {
            return res.status( 204 ).json( { message: 'No Content' } )
        }
        return res.status( 404 ).json( { message: 'Not Found' } )
    } catch ( error ) {
        throw error
    }
}
