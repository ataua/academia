import { Model } from "sequelize";
import {
    createUser,
    getUserById,
    getUsers,
    getUserByEmail,
    getUserByEmailAndPassword,
    deleteUser,
    updateUser,
    getUserWithPassword,
    getUserImage
} from "../repositories/UserRepository";
import { IUser } from "../types/models";
import { hashPassword } from "@/lib/hash";
import Err from "@/lib/err";

export const createUserService = async ( userData: IUser ): Promise<Model<IUser>> => {
    try {
        return await createUser( userData )
    } catch ( error: any ) {
        if ( error.code ) throw error
        throw new Err( 500, error.message )
    }
}

export const getUsersService = async () => {
    try {
        return await getUsers()
    } catch ( error: any ) {
        if ( error.code ) throw error
        throw new Err( 500, error.message )
    }
}

export const updateUserService = async ( userData: IUser, id: string ): Promise<IUser | null> => {
    try {
        if ( userData.email ) {
            const userByEmail = await getUserByEmail( userData.email )
            if ( userByEmail && userByEmail.id !== id ) {
                throw new Err( 400, 'Email already in use' )
            }
        }
        if ( userData.password ) {
            userData.password = await hashPassword( userData.password )
        }
        const updatedUser = await updateUser( userData, id )
        return updatedUser
    } catch ( error: any ) {
        if ( error.code ) throw error
        throw new Err( 500, error.message )
    }
}

export const getUserService = async ( id: string ): Promise<Model<IUser> | null> => {
    try {
        return await getUserById( id )
    } catch ( error: any ) {
        if ( error.code ) throw error
        throw new Err( 500, error.message )
    }
}

export const getUserImageService = async ( id: string ): Promise<Model<IUser> | null> => {
    try {
        return await getUserImage( id )
    } catch ( error: any ) {
        if ( error.code ) throw error
        throw new Err( 500, error.message )
    }
}

export const getUserByEmailAndPasswordService = async ( email: string, password: string ): Promise<IUser | null> => {
    try {
        return await getUserByEmailAndPassword( email, password )
    } catch ( error: any ) {
        if ( error.code ) throw error
        throw new Err( 500, error.message )
    }
}

export const getUserByEmailService = async ( email: string ): Promise<IUser | null> => {
    try {
        return await getUserByEmail( email )
    } catch ( error: any ) {
        if ( error.code ) throw error
        throw new Err( 500, error.message )
    }
}

export const deleteUserService = async ( id: string ): Promise<number> => {
    try {
        return await deleteUser( id )
    } catch ( error: any ) {
        if ( error.code ) throw error
        throw new Err( 500, error.message )
    }
}
