import { Model } from "sequelize";
import {
    createUser,
    getUserById,
    getUsers,
    getUserByEmail,
    deleteUser,
    updateUser,
    getUserImage
} from "@/(repositories)/UserRepository";
import { IUser } from "@/(types)/models";
import { comparePassword, hashPassword } from "@/(lib)/hash";
import Err from "@/(lib)/err";

export const createUserService = async ( userData: IUser ): Promise<Model<IUser>> => {
    try {
        if ( userData.password ) {
            userData.password = await hashPassword( userData.password )
        }
        const userExists = await getUserByEmail( userData.email )
        if ( userExists ) {
            throw new Err( 400, 'Já existe um usuário com o e-mail informado.' )
        }
        return await createUser( userData )
    } catch ( error: any ) {
        if ( error?.code ) throw error
        throw new Err( 500, error?.message )
    }
}

export const getUsersService = async () => {
    try {
        return await getUsers()
    } catch ( error: any ) {
        if ( error?.code ) throw error
        throw new Err( 500, error?.message )
    }
}

export const updateUserService = async ( userData: IUser, id: string ): Promise<IUser | null> => {
    try {
        if ( userData.email ) {
            const userByEmail = await getUserByEmail( userData.email )
            if ( userByEmail && userByEmail.id !== id ) {
                throw new Err( 400, 'Já existe um usuário com o e-mail informado' )
            }
        }
        if ( userData.password ) {
            userData.password = await hashPassword( userData.password )
        }
        const updatedUser = await updateUser( userData, id )
        return updatedUser
    } catch ( error: any ) {
        if ( error?.code ) throw error
        throw new Err( 500, error?.message )
    }
}

export const getUserService = async ( id: string ): Promise<Model<IUser> | null> => {
    try {
        return await getUserById( id )
    } catch ( error: any ) {
        if ( error?.code ) throw error
        throw new Err( 500, error?.message )
    }
}

export const getUserImageService = async ( id: string ) => {
    try {
        return await getUserImage( id )
    } catch ( error: any ) {
        if ( error?.code ) throw error
        throw new Err( 500, error?.message )
    }
}
interface IFullUser extends IUser {
    password: string;
}
export const getUserByEmailAndPasswordService = async ( email: string, password: string ): Promise<IUser | null> => {
    try {
        const user = await getUserByEmail( email )
        if ( !user ) throw new Err( 404, 'Não encontrado' )
        if ( user?.password ) {
            const passwordIsCorrect = await comparePassword( password, user.password )
            if ( !passwordIsCorrect ) {
                throw new Err( 401, 'Credenciais inválidas' )
            }
            delete user.password
        } else throw new Err( 401, 'Credenciais inválidas' )
        return user
    } catch ( error: any ) {
        if ( error?.code ) throw error
        throw new Err( 500, error?.message )
    }
}

export const getUserByEmailService = async ( email: string ): Promise<IUser | null> => {
    try {
        const user = await getUserByEmail( email )
        if ( !user ) throw new Err( 404, 'Não encontrado' )
        delete user.password
        return user
    } catch ( error: any ) {
        if ( error?.code ) throw error
        throw new Err( 500, error?.message )
    }
}

export const deleteUserService = async ( id: string ): Promise<number> => {
    try {
        return await deleteUser( id )
    } catch ( error: any ) {
        if ( error?.code ) throw error
        throw new Err( 500, error?.message )
    }
}
