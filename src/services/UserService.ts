import { Model } from "sequelize";
import { createUser, getUsers } from "../repositories/UserRepository";
import { IUserAttributes, IUserModel } from "../types/models";


export const createUserService = async ( userData: IUserAttributes ): Promise<Model<IUserModel, IUserAttributes>> => {
    try {
        return await createUser( userData )
    } catch ( error ) {
        throw error
    }
}

export const getUsersService = async (): Promise<Model<IUserModel, IUserAttributes>[]> => {
    try {
        return await getUsers()
    } catch ( error ) {
        throw error
    }
}
