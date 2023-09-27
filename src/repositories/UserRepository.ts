import { Model } from "sequelize";
import { UserModel } from "../models/UserModel";
import { IUserModel } from '../types/models.d';
import { comparePassword, hashPassword } from "@/lib/hash";

await UserModel.sync()

export const createUser = async ( userData: IUserModel ): Promise<Model<IUserModel, IUserModel>> => {
    try {
        const user = await UserModel.create( userData, {
            returning: true,
            attributes: { exclude: [ 'password' ] },
        } );
        return user
    } catch ( error ) {
        throw error;
    }
}

export const updateUser = async ( userData: IUserModel ): Promise<Model<IUserModel, IUserModel>> => {
    try {
        const [ _, updated ] = await UserModel.update( userData, {
            where: { id: userData.id },
            returning: true,
            attributes: { exclude: 'password' }
        } );
        return updated[ 0 ]
    } catch ( error ) {
        throw error;
    }
}


export const getUserWithPassword = async ( id: string | null ): Promise<Model<IUserModel, IUserModel> | null> => {
    try {
        if ( !id ) {
            return null
        }
        const user = await UserModel.findByPk( id );
        return user;
    } catch ( error ) {
        throw error;
    }
}

export const getUser = async ( id: string ): Promise<Model<IUserModel, IUserModel> | null> => {
    try {
        const user = await UserModel.findByPk(
            id,
            { attributes: { exclude: [ 'password' ] } }
        );
        return user;
    } catch ( error ) {
        throw error;
    }
}

export const getUsers = async (): Promise<Model<IUserModel, IUserModel>[] | null> => {
    try {
        const users = await UserModel.findAll( {
            attributes: { exclude: [ 'password' ] }
        } );
        return users;
    } catch ( error ) {
        throw error;
    }
}

export const getUserByEmailAndPassword = async ( email: string, password: string ): Promise<Model<IUserModel, IUserModel> | null> => {
    try {
        const user = await UserModel.findOne( {
            where: { email },
            toJSON: true
        } );
        let compareIsOK
        if ( user ) {
            compareIsOK = await comparePassword( password, user.password )
        }
        if ( compareIsOK ) {
            console.log( user )
            delete user.password
            return user;
        }
        return null;
    } catch ( error ) {
        throw error;
    }
}

export const getUserByEmail = async ( email: string ): Promise<Model<IUserModel, IUserModel> | null> => {
    try {
        const user = await UserModel.findOne( {
            where: { email },
            attributes: { exclude: [ 'password' ] },
        } );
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
