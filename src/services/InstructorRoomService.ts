
import Err from '@/lib/err';
import {
    createInstructorRoomRelationship,
    getInstructorsByRoom,
    getRoomsByInstructor,
    deleteInstructorRoomRelationship
} from '../repositories/InstructorRoomRepository';

export const cretateInstructorRoomService = async ( instructorId: string, roomId: number ) => {
    try {
        return await createInstructorRoomRelationship( instructorId, roomId )
    } catch ( error: any ) {
        if ( error.code ) {
            throw error
        } else {
            throw new Err( 500, error )
        }
    }
}

export const getRoomsByInstructorService = async ( instructorId: string ) => {
    try {
        const rooms = await getRoomsByInstructor( instructorId )

        console.log( rooms )

        return rooms
    } catch ( error: any ) {
        if ( error.code ) {
            throw error
        } else {
            throw new Err( 500, error )
        }
    }
}

export const getInstructorsByRoomService = async ( roomId: number ) => {
    try {
        const instructors = await getInstructorsByRoom( roomId )

        console.log( instructors )

        return instructors
    } catch ( error: any ) {
        if ( error.code ) {
            throw error
        } else {
            throw new Err( 500, error )
        }
    }
}

export const deleteInstructorRoomService = async ( instructorId: string, roomId: number ) => {
    try {
        return await deleteInstructorRoomRelationship( instructorId, roomId )
    } catch ( error: any ) {
        if ( error.code ) {
            throw error
        } else {
            throw new Err( 500, error )
        }
    }
}
