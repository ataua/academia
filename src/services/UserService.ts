import { Model } from "sequelize";
import {
    createUser,
    getUserById,
    getUsers,
    getUserByEmail,
    getUserByEmailAndPassword,
    deleteUser,
    updateUser,
    getUserWithPassword
} from "../repositories/UserRepository";
import { IUser } from "../types/models";
import { hashPassword } from "@/lib/hash";


export const createUserService = async ( userData: IUser ): Promise<Model<IUser>> => {
    try {
        if ( userData.password ) {
            userData.password = await hashPassword( userData.password )
            return await createUser( userData )
        }
        userData.isAdmin = false
        userData.isInstructor = false
        throw new Error( 'Password is required' )
    } catch ( error ) {
        throw error
    }
}

export const getUsersService = async (): Promise<Model<IUser>[] | null> => {
    try {
        return await getUsers()
    } catch ( error ) {
        throw error
    }
}

export const updateUserService = async ( userData: IUser, id: string ): Promise<IUser> => {
    try {
        const user = await getUserWithPassword( id )
        if ( !user ) {
            throw new Error( 'User not found' )
        }
        if ( userData.email ) {
            const userByEmail = await getUserByEmail( userData.email )
            if ( userByEmail && userByEmail.id !== id ) {
                throw new Error( 'Email already in use' )
            }
        }
        if ( userData.password ) {
            userData.password = await hashPassword( userData.password )
        }
        const updatedUser = await updateUser( userData, id )
        return updatedUser
    } catch ( error ) {
        throw error
    }
}

export const getUserService = async ( id: string ): Promise<Model<IUser> | null> => {
    try {
        return await getUserById( id )
    } catch ( error ) {
        throw error
    }
}

export const getUserByEmailAndPasswordService = async ( email: string, password: string ): Promise<IUser | null> => {
    try {
        return await getUserByEmailAndPassword( email, password )
    } catch ( error ) {
        throw error
    }
}

export const getUserByEmailService = async ( email: string ): Promise<IUser | null> => {
    try {
        return await getUserByEmail( email )
    } catch ( error ) {
        throw error
    }
}

export const deleteUserService = async ( id: string ): Promise<number> => {
    try {
        return await deleteUser( id )
    } catch ( error ) {
        throw error
    }
}
