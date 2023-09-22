import { Model, Optional } from "sequelize";
import { UserModel } from "../models/UserModel";
import { IUserAttributes, IUserAttributesOptional, IUserModel } from '../types/models.d';

await UserModel.sync()

export const createUser = async ( userData: IUserAttributes ): Promise<Model<IUserModel, IUserAttributes>> => {
    try {
        const user = await UserModel.create( userData, { returning: true } );
        return user
    } catch ( error ) {
        throw error;
    }
}

export const updateUser = async ( userData: IUserAttributesOptional ): Promise<Model<IUserModel, IUserAttributesOptional>> => {
    try {
        const [ _, updated ] = await UserModel.update( userData, { where: { id: userData.id }, returning: true } );
        return updated[ 0 ]
    } catch ( error ) {
        throw error;
    }
}

export const getUser = async ( id: string ): Promise<Model<IUserModel, IUserAttributes> | null> => {
    try {
        const user = await UserModel.findByPk( id );
        return user;
    } catch ( error ) {
        throw error;
    }
}

export const getUsers = async (): Promise<Model<IUserModel, IUserAttributes>[] | null> => {
    try {
        const users = await UserModel.findAll();
        return users;
    } catch ( error ) {
        throw error;
    }
}

export const getUserByEmailAndPassword = async ( email: string, password: string ): Promise<Model<IUserModel, IUserAttributes> | null> => {
    try {
        const user = await UserModel.findOne( { where: { email, password } } );
        return user;
    } catch ( error ) {
        throw error;
    }
}

export const getUserByEmail = async ( email: string ): Promise<Model<IUserModel, IUserAttributes> | null> => {
    try {
        const user = await UserModel.findOne( { where: { email } } );
        return user;
    } catch ( error ) {
        throw error;
    }
}

export const deleteUser = async ( id: string ): Promise<number> => {
    try {
        return await UserModel.destroy( { where: { id }, truncate: false } );
    } catch ( error ) {
        throw error;
    }
}
