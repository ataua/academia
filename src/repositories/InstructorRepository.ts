import { Model } from "sequelize";
import { InstructorModel } from "../models/InstructorModel";
import { IInstructor } from '../types/models';
import { comparePassword, hashPassword } from "@/lib/hash";
import Err from "@/lib/err";

export const createInstructor = async ( InstructorData: IInstructor ) => {
    try {
        const Instructor = await InstructorModel.create( InstructorData, {
            returning: true,
        } );
        return Instructor
    } catch ( error: any ) {
        throw new Err( 500, error );
    }
}

export const updateInstructor = async ( id: string, InstructorData: IInstructor ) => {
    try {
        const Instructor = await InstructorModel.findByPk( id, {
        } )
        if ( Instructor ) {
            await Instructor.update( InstructorData )
            await Instructor.save()
            const res = Instructor.get( { plain: true } )
            return res
        }
        return null
    } catch ( error: any ) {
        throw new Err( 500, error );
    }
}

export const getInstructorById = async ( id: string ) => {
    try {
        const Instructor = await InstructorModel.findByPk( id );
        return Instructor;
    } catch ( error: any ) {
        throw new Err( 500, error );
    }
}

export const getInstructors = async () => {
    try {
        const Instructors = await InstructorModel.findAll();
        return Instructors;
    } catch ( error: any ) {
        throw new Err( 500, error );
    }
}

export const deleteInstructor = async ( id: string ) => {
    try {
        return await InstructorModel.destroy( { where: { id }, truncate: false } );
    } catch ( error: any ) {
        throw new Err( 500, error );
    }
}
