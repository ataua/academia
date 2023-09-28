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

export const updateUser = async ( userData: IUserModel, id: string ): Promise<IUserModel> => {
    try {
        const user = await UserModel.findByPk( id, {
            attributes: { exclude: [ 'password' ] },
        } )
        if ( user ) {
            await user.update( userData )
            await user.save()
            const res = user.get( { plain: true } )
            return res
        }
        throw new Error( 'User not found' )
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

export const getUserByEmailAndPassword = async ( email: string, password: string ): Promise<IUserModel | null> => {
    try {
        const user = await UserModel.findOne( {
            where: { email },
        } );
        let passwordIsCorrect = false
        if ( user ) {
            const pwd: string = user.get( 'password' ) as string
            passwordIsCorrect = await comparePassword( password, pwd )
        }
        if ( !user || !passwordIsCorrect ) {
            throw new Error( 'Invalid credentials' )
        }
        const { id } = user as unknown as IUserModel
        const found = await UserModel.findByPk( id, {
            attributes: { exclude: [ 'password' ] }
        } );
        return found as unknown as IUserModel;
    } catch ( error ) {
        throw error;
    }
}

export const getUserByEmail = async ( email: string ): Promise<IUserModel | null> => {
    try {
        const user = await UserModel.findOne( {
            where: { email },
            attributes: { exclude: [ 'password' ] },
        } );
        return user as unknown as IUserModel;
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
