import { InstructorModel } from "@/(models)/InstructorModel"
import { UserModel } from "@/(models)/UserModel"

export const userToInstructor = async ( id: string, role: 'instructor1' | 'instructor2' ) => {
    await UserModel.update( { role }, { where: { id } } )
    await InstructorModel.create( { id } )
}

export const anyToUser = async ( id: string ) => {
    await InstructorModel.destroy( { where: { id } } )
    await UserModel.update( { role: 'user' }, { where: { id } } )
}

export const instructorToAdmin = async ( id: string ) => {
    await UserModel.update( { role: 'admin' }, { where: { id } } )
}

export const adminToInstructor = async ( id: string ) => {
    await UserModel.update( { role: 'instructor2' }, { where: { id } } )
}

export const userToAdmin = async ( id: string ) => {
    await userToInstructor( id, 'instructor2' )
    await instructorToAdmin( id )
}

export const changeInstructor = async ( id: string, role: 'instructor1' | 'instructor2' ) => {
    await UserModel.update( { role }, { where: { id } } )
}
