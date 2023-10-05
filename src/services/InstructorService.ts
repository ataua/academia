import { createInstructor, deleteInstructor, getInstructorById, getInstructors, updateInstructor } from "@/repositories/InstructorRepository"
import { IInstructor } from "@/types/models"

export const createInstructorService = async ( InstructorData: IInstructor ) => {
    try {
        return await createInstructor( InstructorData )
    } catch ( error: any ) {
        if ( error.code ) {
            throw error
        } else {
            throw new Err( 500, error )
        }
    }
}

export const getInstructorsService = async () => {
    try {
        return await getInstructors()
    } catch ( error: any ) {
        if ( error.code ) {
            throw error
        } else {
            throw new Err( 500, error )
        }
    }
}

export const getInstructorByIdService = async ( id: string ) => {
    try {
        return await getInstructorById( id )
    } catch ( error: any ) {
        if ( error.code ) {
            throw error
        } else {
            throw new Err( 500, error )
        }
    }
}

export const updateInstructorService = async ( id: string, InstructorData: IInstructor ) => {
    try {
        return await updateInstructor( id, InstructorData )
    } catch ( error: any ) {
        if ( error.code ) {
            throw error
        } else {
            throw new Err( 500, error )
        }
    }
}

export const deleteInstructorService = async ( id: string ): Promise<number> => {
    try {
        return await deleteInstructor( id )
    } catch ( error: any ) {
        if ( error.code ) {
            throw error
        } else {
            throw new Err( 500, error )
        }
    }
}
