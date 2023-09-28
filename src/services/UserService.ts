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
import { IUserModel } from "../types/models";
import { hashPassword } from "@/lib/hash";


export const createUserService = async ( userData: IUserModel ): Promise<Model<IUserModel, IUserModel>> => {
    try {
        if ( userData.password ) {
            userData.password = await hashPassword( userData.password )
            return await createUser( userData )
        }
        throw new Error( 'Password is required' )
    } catch ( error ) {
        throw error
    }
}

export const getUsersService = async (): Promise<Model<IUserModel, IUserModel>[] | null> => {
    try {
        return await getUsers()
    } catch ( error ) {
        throw error
    }
}

export const updateUserService = async ( userData: IUserModel, id: string ): Promise<IUserModel | null> => {
    try {
        if(userData.password){
            userData.password = await hashPassword(userData.password)
        }
        const updatedUser = await updateUser( userData, id )
        return updatedUser as unknown as IUserModel
    } catch ( error ) {
        throw error
    }
}

export const getUserService = async ( id: string ): Promise<Model<IUserModel, IUserModel> | null> => {
    try {
        return await getUser( id )
    } catch ( error ) {
        throw error
    }
}

export const getUserByEmailAndPasswordService = async ( email: string, password: string ): Promise<IUserModel | null> => {
    try {
        return await getUserByEmailAndPassword( email, password )
    } catch ( error ) {
        throw error
    }
}

export const getUserByEmailService = async ( email: string ): Promise<IUserModel | null> => {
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
