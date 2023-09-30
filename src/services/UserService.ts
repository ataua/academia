import { Model } from "sequelize";
import {
    createUser,
    getUser,
    getUsers,
    getUserByEmail,
    getUserByEmailAndPassword,
    deleteUser,
    updateUser,
    getUserWithPassword
} from "../repositories/UserRepository";
import { IUser } from "../types/models";
import { hashPassword } from "@/lib/hash";


export const createUserService = async ( userData: IUser ): Promise<Model<IUser, IUser>> => {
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

export const getUsersService = async (): Promise<Model<IUser, IUser>[] | null> => {
    try {
        return await getUsers()
    } catch ( error ) {
        throw error
    }
}

export const updateUserService = async ( userData: IUser, id: string ): Promise<IUser | null> => {
    try {
        if(userData.password){
            userData.password = await hashPassword(userData.password)
        }
        const updatedUser = await updateUser( userData, id )
        return updatedUser as unknown as IUser
    } catch ( error ) {
        throw error
    }
}

export const getUserService = async ( id: string ): Promise<Model<IUser, IUser> | null> => {
    try {
        return await getUser( id )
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

export const deleteUserService = async ( id: string ): Promise<void> => {
    try {
        await deleteUser( id )
    } catch ( error ) {
        throw error
    }
}
