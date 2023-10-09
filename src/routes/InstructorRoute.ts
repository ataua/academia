import {
    createInstructorService,
    deleteInstructorService,
    getInstructorByIdService,
    getInstructorsService,
    updateInstructorService
} from "@/services/InstructorService"
import { NextApiRequest, NextApiResponse } from "next"

export const createInstructorRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        const instructor = await createInstructorService( req.body )
        if ( instructor ) {
            return res.status( 201 ).json( instructor )
        }
        return res.status( 500 ).json( { message: "Instructor could not be created" } )
    }
    catch ( error: any ) {
        if ( error.code ) {
            return res.status( error.code ).json( error )
        } else {
            return res.status( 500 ).json( { message: 'Internal Server Error', error } )
        }
    }
}

export const getInstructorsRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        const instructor = await getInstructorsService()
        if ( instructor ) {
            return res.status( 200 ).json( instructor )
        }
        return res.status( 404 ).json( { message: "Instructors not found" } )
    } catch ( error: any ) {
        if ( error.code ) {
            return res.status( error.code ).json( error )
        } else {
            return res.status( 500 ).json( { message: 'Internal Server Error', error } )
        }
    }
}

export const getInstructorByIdRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        let { instructorId } = req.query
        if ( !instructorId ) {
            return res.status( 400 ).json( { message: "instructorId is necessary" } )
        }
        if ( typeof instructorId === 'object' ) {
            instructorId = instructorId[ 0 ]
        }
        const instructor = await getInstructorByIdService( instructorId )
        if ( instructor ) {
            return res.status( 200 ).json( instructor )
        }
        return res.status( 404 ).json( { message: "Instructor not found" } )
    } catch ( error: any ) {
        if ( error.code ) {
            return res.status( error.code ).json( error )
        } else {
            return res.status( 500 ).json( { message: 'Internal Server Error', error } )
        }
    }
}

export const updateInstructorRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        let { instructorId } = req.query
        if ( !instructorId ) {
            return res.status( 400 ).json( { message: "instructorId is necessary" } )
        }
        if ( typeof instructorId === 'object' ) {
            instructorId = instructorId[ 0 ]
        }
        const instructor = await updateInstructorService( instructorId, req.body )
        if ( instructor ) {
            return res.status( 200 ).json( instructor )
        }
        return res.status( 404 ).json( { message: "Instructor not found" } )
    } catch ( error: any ) {
        if ( error.code ) {
            return res.status( error.code ).json( error )
        } else {
            return res.status( 500 ).json( { message: 'Internal Server Error', error } )
        }
    }
}

export const deleteInstructorRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        let { instructorId } = req.query
        if ( !instructorId ) {
            return res.status( 400 ).json( { message: "instructorId is necessary" } )
        }
        if ( typeof instructorId === 'object' ) {
            instructorId = instructorId[ 0 ]
        }
        const deleted = await deleteInstructorService( instructorId )
        if ( deleted != 0 ) {
            return res.status( 204 ).json( { message: "No Content" } )
        }
        return res.status( 404 ).json( { message: "Instructor not found" } )
    }
    catch ( error: any ) {
        if ( error.code ) {
            return res.status( error.code ).json( error )
        } else {
            return res.status( 500 ).json( { message: 'Internal Server Error', error } )
        }
    }
}

