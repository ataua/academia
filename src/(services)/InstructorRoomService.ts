
import Err from '@/(lib)/err';
import {
    createInstructorRoomRelationship,
    getInstructorsByRoom,
    getRoomsByInstructor,
    deleteInstructorRoomRelationship
} from '@/(repositories)/InstructorRoomRepository';

export const createInstructorRoomService = async ( instructorId: string, roomId: number ) => {
    try {
        return await createInstructorRoomRelationship( instructorId, roomId )
    } catch ( error: any ) {
        if ( error?.code ) throw error
        throw new Err( 500, error?.message )
    }
}

export const getRoomsByInstructorService = async ( instructorId: string ) => {
    try {
        const rooms = await getRoomsByInstructor( instructorId )
        return rooms
    } catch ( error: any ) {
        if ( error?.code ) throw error
        throw new Err( 500, error?.message )
    }
}

export const getInstructorsByRoomService = async ( roomId: number ) => {
    try {
        const instructors = await getInstructorsByRoom( roomId )
        return instructors
    } catch ( error: any ) {
        if ( error?.code ) throw error
        throw new Err( 500, error?.message )
    }
}

export const deleteInstructorRoomService = async ( instructorId: string, roomId: number ) => {
    try {
        return await deleteInstructorRoomRelationship( instructorId, roomId )
    } catch ( error: any ) {
        if ( error?.code ) throw error
        throw new Err( 500, error?.message )
    }
}
