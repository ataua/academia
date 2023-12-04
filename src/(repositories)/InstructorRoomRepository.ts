import { InstructorRoomModel } from "@/(models)/InstructorRoomModel"
import { getInstructorById } from "./InstructorRepository"
import { getRoomById } from "./RoomRepository"
import Err from "@/(lib)/err"

export const createInstructorRoomRelationship = async ( instructorId: string, roomId: number ) => {
    try {
        const instructor = await getInstructorById( instructorId )
        if ( !instructor ) {
            throw "Instructor not found"
        }
        const room = await getRoomById( roomId )
        if ( !room ) {
            throw "Instructor or Room not found"
        }
        if ( room.get( 'studioId', { plain: true } ) !== instructor.get( 'studioId', { plain: true } ) ) {
            throw 'Instructor is not authorized to use this studio'
        }
        const created = await InstructorRoomModel.create( { instructorId: instructor.get( 'id' ) as string, roomId: room.get( 'id' ) as number }, { returning: true } )
        return created
    } catch ( error: any ) {
        throw new Err( 500, error?.message );
    }
}

export const getInstructorsByRoom = async ( roomId: number ) => {
    try {
        return await InstructorRoomModel.findAll( { where: { roomId } } )
    } catch ( error: any ) {
        throw new Err( 500, error?.message );
    }
}

export const getRoomsByInstructor = async ( instructorId: string ) => {
    try {
        return await InstructorRoomModel.findAll( { where: { instructorId } } )
    } catch ( error: any ) {
        throw new Err( 500, error?.message );
    }
}

export const deleteInstructorRoomRelationship = async ( instructorId: string, roomId: number ): Promise<number> => {
    try {
        return await InstructorRoomModel.destroy( { where: { instructorId, roomId } } )
    } catch ( error: any ) {
        throw new Err( 500, error?.message );
    }
}

