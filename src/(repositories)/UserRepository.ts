import { Model } from "sequelize";
import { UserModel } from "@/(models)/UserModel";
import { IUser } from '@/(types)/models';
import Err from "@/lib/err";
import { ImageModel } from "@/(db)/models/ImageModel";
import { InstructorModel } from "@/(models)/InstructorModel";
import { createInstructor, deleteInstructor, getInstructorById } from "./InstructorRepository";

export const createUser = async ( userData: IUser ): Promise<Model<IUser>> => {
    try {
        const user = await UserModel.create( userData, {
            returning: true,
            attributes: { exclude: [ 'password' ] },
        } );
        return user
    } catch ( error: any ) {
        if ( error.code ) throw error
        throw new Err( 500, error.message )
    }
}

export const updateUser = async ( userData: IUser, id: string ): Promise<IUser | null> => {
    try {
        const user = await UserModel.findByPk( id, {
            attributes: { exclude: [ 'password' ] },
        } )
        if ( user ) {
            const instructor = await getInstructorById( id )
            if ( userData.role == 'instructor' ) {
                const instructor = await createInstructor( {
                    id,
                    canCreate: false
                } )
            } else {
                await deleteInstructor( id )
            }
            await user.update( userData )
            await user.save()
            const res = user.get( {
                plain: true,
            } )
            return res
        }
        return null
    } catch ( error: any ) {
        if ( error.code ) throw error
        throw new Err( 500, error.message )
    }
}

export const getUserWithPassword = async ( id: string ): Promise<Model<IUser> | null> => {
    try {
        return await UserModel.findByPk( id );
    } catch ( error: any ) {
        if ( error.code ) throw error
        throw new Err( 500, error.message )
    }
}

export const getUserById = async ( id: string ): Promise<Model<IUser> | null> => {
    try {
        const user = await UserModel.findByPk(
            id,
            {
                attributes: {
                    exclude: [ 'password' ],
                },
            }
        );
        return user;
    } catch ( error: any ) {
        if ( error.code ) throw error
        throw new Err( 500, error.message )
    }
}

export const getUserImage = async ( id: string ) => {
    // TODO: return only the image
    try {
        const user = await UserModel.findByPk(
            id, { include: [ { model: ImageModel, as: 'userImage' } ], }
        );
        if ( !user ) throw new Err( 404, 'Not Found' )
        const image = user.get( 'userImage' );
        if ( !image ) throw new Err( 404, 'Not Found' )
        return image
    } catch ( error: any ) {
        if ( error.code ) throw error
        throw new Err( 500, error.message )
    }
}

export const getUsers = async (): Promise<Model<IUser>[] | null> => {
    try {
        const users = await UserModel.findAll( {
            attributes: {
                exclude: [ 'password' ],
            },
        } );
        return users;
    } catch ( error: any ) {
        if ( error.code ) throw error
        throw new Err( 500, error.message )
    }
}

export const getUserByEmail = async ( email: string ) => {
    try {
        const user = await UserModel.findOne( {
            where: { email },
            plain: true,
        } );
        return user as unknown as IUser;
    } catch ( error: any ) {
        if ( error.code ) throw error
        throw new Err( 500, error.message )
    }
}

export const deleteUser = async ( id: string ): Promise<number> => {
    try {
        return await UserModel.destroy( { where: { id }, truncate: false } );
    } catch ( error: any ) {
        if ( error.code ) throw error
        throw new Err( 500, error.message )
    }
}
