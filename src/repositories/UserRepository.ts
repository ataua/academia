import { Model } from "sequelize";
import { UserModel } from "../models/UserModel";
import { IUserAttributes, IUserModel } from '../types/models.d';

await UserModel.sync()

export const createUser = async ( userData: IUserAttributes ): Promise<Model<IUserModel, IUserAttributes>> => {
    try {
        const user = await UserModel.create( userData, { returning: true } );
        return user
    } catch ( error ) {
        throw error;
    }
}

export const getUsers = async (): Promise<Model<IUserModel, IUserAttributes>[]> => {
    try {
        const users = await UserModel.findAll();
        return users;
    } catch ( error ) {
        throw error;
    }
}

export const deleteUsers = async ( id: number ): Promise<void> => {
    try {
        await UserModel.destroy( { where: { id }, truncate: false } );
    } catch ( error ) {
        throw error;
    }
}
