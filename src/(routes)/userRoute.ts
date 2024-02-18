import { NextApiRequest, NextApiResponse } from 'next';
import {
    createUserService,
    getUsersService,
    updateUserService,
    getUserService,
    getUserImageService,
    getUserByEmailAndPasswordService,
    getUserByEmailService,
    deleteUserService,
    getInstructorsService,
    getUserEventsService,
    updateUserEventsService,
    createUserEventService,
    deleteUserEventService,
    getInstructorEventsService,
    updateIsPresentService
} from '@/(services)/UserService';
import { Model } from 'sequelize';
import { IImage } from '@/(types)/models';
import Err from '@/(lib)/err';
import { getToken } from "next-auth/jwt";

export const createUserRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        const userData = req.body
        const token = await getToken( { req, secret: process.env.NEXTAUTH_SECRET } )
        if ( !token?.isAdmin ) {
            userData.role = 'user'
        }
        const user = await createUserService( userData )
        return res.status( 201 ).json( user )
    } catch ( error: any ) {
        return res.status( error?.code || 500 ).json( error?.message || error )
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
        return res.status( error?.code || 500 ).json( error?.message || error )
    }
}

export const getUserImageRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        let { userId = 'none' } = req.query
        if ( typeof userId === 'object' ) {
            userId = userId[ 0 ]
        }
        const image = await getUserImageService( userId ) as Model<IImage>
        if ( image?.get( 'data' ) ) {
            res.setHeader( 'Content-Type', 'image/webp' )
            res.setHeader( 'Content-Disposition', 'inline; filename="profile.webp"' )
            return res.send( image.get( 'data' ) )
        }
        throw new Err( 404, 'Não encontrado' )
    } catch ( error: any ) {
        return res.status( error?.code || 500 ).json( error?.message || error )
    }
}

export const getUsersRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        const users = await getUsersService()
        return res.status( 200 ).json( users )
    } catch ( error: any ) {
        return res.status( error?.code || 500 ).json( error?.message || error )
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
        return res.status( error?.code || 500 ).json( error?.message || error )
    }
}

export const getUserByEmailAndPasswordRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        const { email, password } = req.body
        const user = await getUserByEmailAndPasswordService( email, password )
        if ( user ) {
            return res.status( 200 ).json( user )
            let { userId = 'none', eventId = 'none' } = req.query
            if ( typeof userId === 'object' ) {
                userId = userId[ 0 ]
            }
            if ( typeof eventId === 'object' ) {
                eventId = eventId[ 0 ]
            }
        }
    } catch ( error: any ) {
        return res.status( error?.code || 500 ).json( error?.message || error )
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
        return res.status( error?.code || 500 ).json( error?.message || error )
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
            return res.status( 204 ).end()
        }
        return res.status( 404 ).json( { message: 'Not Found' } )
    } catch ( error: any ) {
        return res.status( error?.code || 500 ).json( error?.message || error )
    }
}

export const getInstructorsRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        const instructors = await getInstructorsService()
        return res.status( 200 ).json( instructors )
    } catch ( error: any ) {
        return res.status( error?.code || 500 ).json( error?.message || error )
    }
}

export const createUserEventRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        let { userId = 'none', eventId = '0' } = req.query
        if ( typeof userId === 'object' ) {
            userId = userId[ 0 ]
        }
        if ( typeof eventId === 'object' ) {
            eventId = eventId[ 0 ]
        }
        const event = await createUserEventService( userId, parseInt( eventId ) )
        return res.status( 201 ).json( event )
    } catch ( error: any ) {
        return res.status( error?.code || 500 ).json( error?.message || error )
    }
}

export const getUserEventsRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        let { userId = 'none' } = req.query
        if ( typeof userId === 'object' ) {
            userId = userId[ 0 ]
        }
        const events = await getUserEventsService( userId, req.query )
        return res.status( 200 ).json( events )
    } catch ( error: any ) {
        return res.status( error?.code || 500 ).json( error?.message || error )
    }
}

export const updateUserEventsRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        let { userId = 'none' } = req.query
        if ( typeof userId === 'object' ) {
            userId = userId[ 0 ]
        }
        const { eventId } = req.body
        if ( !eventId ) throw new Err( 400, 'Missing eventId' )
        const updated = await updateUserEventsService( userId, eventId )
        return res.status( 200 ).json( updated )
    } catch ( error: any ) {
        return res.status( error?.code || 500 ).json( error?.message || error )
    }
}

export const deleteUserEventRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        let { userId = 'none', eventId = '0' } = req.query
        if ( typeof userId === 'object' ) {
            userId = userId[ 0 ]
        }
        if ( typeof eventId === 'object' ) {
            eventId = eventId[ 0 ]
        }
        await deleteUserEventService( userId, parseInt( eventId ) )
        return res.status( 204 ).end()

    } catch ( error: any ) {
        return res.status( error?.code || 500 ).json( error?.message || error )
    }
}

export const getInstructorEventsRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        let { instructorId = 'none' } = req.query
        if ( typeof instructorId === 'object' ) {
            instructorId = instructorId[ 0 ]
        }
        const events = await getInstructorEventsService( instructorId )
        return res.status( 200 ).json( events )
    } catch ( error: any ) {
        return res.status( error?.code || 500 ).json( error?.message || error )
    }
}

export const updateUserEventIsPresentRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        let { userId = 'none', eventId = '0' } = req.query
        if ( typeof userId === 'object' ) {
            userId = userId[ 0 ]
        }
        if ( typeof eventId === 'object' ) {
            eventId = eventId[ 0 ]
        }
        await updateIsPresentService( userId, parseInt( eventId ) )
        return res.status( 204 ).end()
    } catch ( error: any ) {
        return res.status( error?.code || 500 ).json( error?.message || error )
    }
}
