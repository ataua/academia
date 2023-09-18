import { Model } from "sequelize";
import { createUser } from "../repositories/UserRepository";
import { IUserAttributes, IUserModel } from "../types/models";


export const createUserService = async ( userData: IUserAttributes ): Promise<Model<IUserModel, IUserAttributes>> => {
    try {
        return await createUser( userData )
    } catch ( error ) {
        throw error
    }
}
