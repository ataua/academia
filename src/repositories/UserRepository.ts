import { Model } from "sequelize";
import { UserModel } from "../models/UserModel";
import { IUser } from '../types/models.d';
import { comparePassword } from "@/lib/hash";
import Err from "@/lib/err";
import { ImageModel } from "@/models/ImageModel";

export const createUser = async ( userData: IUser ): Promise<Model<IUser>> => {
    try {
        const user = await UserModel.create( userData, {
            returning: true,
            attributes: { exclude: [ 'password' ] },
            include: [
                { model: ImageModel, as: 'image' }
            ],
        } );
        return user
    } catch ( error: any ) {
        if ( error.code ) throw error
        throw new Err( 500, error.message )
    }
}

export const updateUser = async ( userData: IUser, id: string ): Promise<IUser | null> => {
    try {
        const user = await UserModel.findByPk( id, {
            attributes: { exclude: [ 'password' ] },
            include: [
                { model: ImageModel, as: 'image' }
            ],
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
        if ( error.code ) throw error
        throw new Err( 500, error.message )
    }
}


export const getUserWithPassword = async ( id: string ): Promise<Model<IUser> | null> => {
    try {
        return await UserModel.findByPk( id, {
            include: [
                { model: ImageModel, as: 'image' }
            ]
        } );
    } catch ( error: any ) {
        if ( error.code ) throw error
        throw new Err( 500, error.message )
    }
}

export const getUserById = async ( id: string ): Promise<Model<IUser> | null> => {
    try {
        const user = await UserModel.findByPk(
            id,
            {
                attributes: {
                    exclude: [ 'password' ],
                },
                include: [
                    { model: ImageModel, as: 'image' }
                ]
            }
        );
        return user;
    } catch ( error: any ) {
        if ( error.code ) throw error
        throw new Err( 500, error.message )
    }
}

export const getUsers = async (): Promise<Model<IUser>[] | null> => {
    try {
        const users = await UserModel.findAll( {
            attributes: {
                exclude: [ 'password' ],
            },
            include: [
                { model: ImageModel, as: 'image' }
            ]
        } );
        return users;
    } catch ( error: any ) {
        if ( error.code ) throw error
        throw new Err( 500, error.message )
    }
}

export const getUserByEmailAndPassword = async ( email: string, password: string ): Promise<IUser | null> => {
    try {
        const user = await UserModel.findOne( {
            where: { email },
            include: [
                { model: ImageModel, as: 'image' }
            ]
        } );
        // TODO: passar lógica para service
        if ( !user ) {
            throw new Err( 404, 'User not Found' )
        }
        const pwd: string = user.get( 'password' ) as string
        const passwordIsCorrect = await comparePassword( password, pwd )
        if ( !passwordIsCorrect ) {
            throw new Err( 401, 'Invalid credentials' )
        }
        const result = user.toJSON()
        delete result.password
        return result
    } catch ( error: any ) {
        if ( error.code ) throw error
        throw new Err( 500, error.message )
    }
}

export const getUserByEmail = async ( email: string ) => {
    try {
        const user = await UserModel.findOne( {
            where: { email },
            attributes: {
                exclude: [ 'password' ],
            },
            include: [
                { model: ImageModel, as: 'image' }
            ]
        } );
        return user as unknown as IUser;
    } catch ( error: any ) {
        if ( error.code ) throw error
        throw new Err( 500, error.message )
    }
}

export const deleteUser = async ( id: string ): Promise<number> => {
    try {
        return await UserModel.destroy( { where: { id }, truncate: false } );
    } catch ( error: any ) {
        if ( error.code ) throw error
        throw new Err( 500, error.message )
    }
}
