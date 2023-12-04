import Err from "@/(lib)/err";
import {
    createInstructorRoomService,
    deleteInstructorRoomService,
    getInstructorsByRoomService,
    getRoomsByInstructorService
} from "@/(services)/InstructorRoomService";
import { NextApiRequest, NextApiResponse } from "next";

export const createInstructorRoomRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        let { roomId = '0', instructorId = '0' } = req.query
        if ( typeof roomId === 'object' ) {
            roomId = roomId[ 0 ]
        }
        if ( typeof instructorId === 'object' ) {
            instructorId = instructorId[ 0 ]
        }
        const relationship = await createInstructorRoomService( instructorId, parseInt( roomId ) )
        if ( !relationship ) {
            throw new Err( 500, 'Erro ao criar relação instrutor - sala' )
        }
        return res.status( 201 ).json( { message: 'Sucesso ao criar relação instrutor - sala' } )
    } catch ( error: any ) {
        if ( error?.code ) throw error
        throw new Err( 500, error?.message )
    }
}

export const getInstructorsByRoomRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        let { id = '0' } = req.query
        if ( typeof id === 'object' ) {
            id = id[ 0 ]
        }
        const instructors = await getInstructorsByRoomService( parseInt( id ) )
        if ( instructors.length ) {
            return res.status( 200 ).json( instructors )
        }
        throw new Err( 404, 'Não encontrado' )
    } catch ( error: any ) {
        if ( error?.code ) throw error
        throw new Err( 500, error?.message )
    }
}

export const getRoomsByInstructorRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        let { id = '0' } = req.query
        if ( typeof id === 'object' ) {
            id = id[ 0 ]
        }
        const rooms = await getRoomsByInstructorService( id )
        if ( rooms.length ) {
            return res.status( 200 ).json( rooms )
        }
        throw new Err( 404, 'Não encontrado' )
    } catch ( error: any ) {
        if ( error?.code ) throw error
        throw new Err( 500, error?.message )
    }
}

export const deleteInstructorRoomRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        let { roomId = '0', instructorId = '0' } = req.query
        if ( typeof roomId === 'object' ) {
            roomId = roomId[ 0 ]
        }
        if ( typeof instructorId === 'object' ) {
            instructorId = instructorId[ 0 ]
        }
        const deleted = await deleteInstructorRoomService( instructorId, parseInt( roomId ) )
        if ( deleted != 0 ) {
            return res.status( 204 ).json( { message: 'No content' } )
        }
        throw new Err( 404, 'Não encontrado' )
    } catch ( error: any ) {
        if ( error?.code ) throw error
        throw new Err( 500, error?.message )
    }
}
