import { InstructorModel } from "@/(models)/InstructorModel";
import { IInstructor } from '@/(types)/models';
import Err from "@/lib/err";

export const createInstructor = async ( InstructorData: IInstructor ) => {
    try {
        const instructor = await InstructorModel.create( InstructorData, {
            returning: true,
        } );
        if ( !instructor ) throw new Err( 500, 'Unable to create Instructor' )
        return instructor;
    } catch ( error: any ) {
        throw new Err( 500, error?.message );
    }
}

export const updateInstructor = async ( id: string, InstructorData: IInstructor ) => {
    try {
        const instructor = await InstructorModel.findByPk( id, {
        } )
        if ( !instructor ) throw new Err( 404, 'Not Found' )
        await instructor.update( InstructorData )
        await instructor.save()
        return instructor.get( { plain: true } )
    } catch ( error: any ) {
        throw new Err( 500, error?.message );
    }
}

export const getInstructorById = async ( id: string ) => {
    try {
        const Instructor = await InstructorModel.findByPk( id );
        return Instructor;
    } catch ( error: any ) {
        throw new Err( 500, error?.message );
    }
}

export const getInstructors = async () => {
    try {
        const Instructors = await InstructorModel.findAll();
        return Instructors;
    } catch ( error: any ) {
        throw new Err( 500, error?.message );
    }
}

export const deleteInstructor = async ( id: string ) => {
    try {
        return await InstructorModel.destroy( { where: { id }, truncate: false } );
    } catch ( error: any ) {
        throw new Err( 500, error?.message );
    }
}
