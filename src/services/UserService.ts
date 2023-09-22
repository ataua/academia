import { Model } from "sequelize";
import {
    createUser,
    getUser,
    getUsers,
    getUserByEmail,
    getUserByEmailAndPassword,
    deleteUser,
    updateUser
} from "../repositories/UserRepository";
import { IUserAttributes, IUserAttributesOptional, IUserModel } from "../types/models";

export const createUserService = async ( userData: IUserAttributes ): Promise<Model<IUserModel, IUserAttributes>> => {
    try {
        return await createUser( userData )
    } catch ( error ) {
        throw error
    }
}

export const getUsersService = async (): Promise<Model<IUserModel, IUserAttributes>[] | null> => {
    try {
        return await getUsers()
    } catch ( error ) {
        throw error
    }
}

export const updateUserService = async ( userData: IUserAttributesOptional, id: string ): Promise<Model<IUserModel, IUserAttributesOptional> | null> => {
    try {
        return await updateUser( { ...userData, id } )
    } catch ( error ) {
        throw error
    }
}

export const getUserService = async ( id: string ): Promise<Model<IUserModel, IUserAttributesOptional> | null> => {
    try {
        return await getUser( id )
    } catch ( error ) {
        throw error
    }
}

export const getUserByEmailAndPasswordService = async ( email: string, password: string ): Promise<Model<IUserModel, IUserAttributesOptional> | null> => {
    try {
        return await getUserByEmailAndPassword( email, password )
    } catch ( error ) {
        throw error
    }
}

export const getUserByEmailService = async ( email: string ): Promise<Model<IUserModel, IUserAttributesOptional> | null> => {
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
