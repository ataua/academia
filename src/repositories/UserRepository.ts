import { Model } from "sequelize";
import { UserModel } from "../models/UserModel";
import { IUser } from '../types/models.d';
import { comparePassword, hashPassword } from "@/lib/hash";
import Err from "@/lib/err";

export const createUser = async ( userData: IUser ): Promise<Model<IUser>> => {
    try {
        const user = await UserModel.create( userData, {
            returning: true,
            attributes: { exclude: [ 'password' ] },
        } );
        return user
    } catch ( error: any ) {
        throw new Err( 500, error.message );
    }
}

export const updateUser = async ( userData: IUser, id: string ): Promise<IUser | null> => {
    try {
        const user = await UserModel.findByPk( id, {
            attributes: { exclude: [ 'password' ] },
        } )
        if ( user ) {
            await user.update( userData )
            await user.save()
            const res = user.get( {
                plain: true,
            } )
            return res
        }
        return null
    } catch ( error: any ) {
        throw new Err( 500, error.message );
    }
}


export const getUserWithPassword = async ( id: string | null ): Promise<Model<IUser> | null> => {
    try {
        if ( !id ) {
            return null
        }
        const user = await UserModel.findByPk( id );
        return user;
    } catch ( error: any ) {
        throw new Err( 500, error.message );
    }
}

export const getUserById = async ( id: string ): Promise<Model<IUser> | null> => {
    try {
        const user = await UserModel.findByPk(
            id,
            { attributes: { exclude: [ 'password' ] } }
        );
        return user;
    } catch ( error: any ) {
        throw new Err( 500, error.message );
    }
}

export const getUsers = async (): Promise<Model<IUser>[] | null> => {
    try {
        const users = await UserModel.findAll( {
            attributes: { exclude: [ 'password' ] }
        } );
        return users;
    } catch ( error: any ) {
        throw new Err( 500, error.message );
    }
}

export const getUserByEmailAndPassword = async ( email: string, password: string ): Promise<IUser | null> => {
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
            throw new Err( 400, 'Invalid credentials' )
        }
        const { id } = user as unknown as IUser
        const found = await UserModel.findByPk( id, {
            attributes: { exclude: [ 'password' ] }
        } );
        return found as unknown as IUser;
    } catch ( error: any ) {
        throw new Err( 500, error.message );
    }
}

export const getUserByEmail = async ( email: string ): Promise<IUser | null> => {
    try {
        const user = await UserModel.findOne( {
            where: { email },
            attributes: { exclude: [ 'password' ] },
        } );
        return user as unknown as IUser;
    } catch ( error: any ) {
        throw new Err( 500, error.message );
    }
}

export const deleteUser = async ( id: string ): Promise<number> => {
    try {
        return await UserModel.destroy( { where: { id }, truncate: false } );
    } catch ( error: any ) {
        throw new Err( 500, error.message );
    }
}
