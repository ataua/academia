import { Model } from "sequelize";
import {
    createUser,
    getUserById,
    getUsers,
    getUserByEmail,
    deleteUser,
    updateUser,
    getUserImage,
    getInstructors,
    createUserEvent,
    deleteUserEvent,
    getUserEvents,
    updateIsPresent,
} from "@/(repositories)/UserRepository";
import { IUser } from "@/(types)/models";
import { comparePassword, hashPassword } from "@/(lib)/hash";
import Err from "@/(lib)/err";
import { getEventsByInstructorId } from "@/(repositories)/EventRepository";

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
        throw new Err( error?.code || 500, error?.message || error )
    }
}

export const getUsersService = async () => {
    try {
        return await getUsers()
    } catch ( error: any ) {
        throw new Err( error?.code || 500, error?.message || error )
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
        throw new Err( error?.code || 500, error?.message || error )
    }
}

export const getUserService = async ( id: string ): Promise<Model<IUser> | null> => {
    try {
        return await getUserById( id )
    } catch ( error: any ) {
        throw new Err( error?.code || 500, error?.message || error )
    }
}

export const getUserImageService = async ( id: string ) => {
    try {
        return await getUserImage( id )
    } catch ( error: any ) {
        throw new Err( error?.code || 500, error?.message || error )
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
        throw new Err( error?.code || 500, error?.message || error )
    }
}

export const getUserByEmailService = async ( email: string ): Promise<IUser | null> => {
    try {
        const user = await getUserByEmail( email )
        if ( !user ) throw new Err( 404, 'Não encontrado' )
        delete user.password
        return user
    } catch ( error: any ) {
        throw new Err( error?.code || 500, error?.message || error )
    }
}

export const deleteUserService = async ( id: string ): Promise<number> => {
    try {
        return await deleteUser( id )
    } catch ( error: any ) {
        throw new Err( error?.code || 500, error?.message || error )
    }
}

export const getInstructorsService = async () => {
    try {
        return await getInstructors()
    } catch ( error: any ) {
        throw new Err( error?.code || 500, error?.message || error )
    }
}

export const createUserEventService = async ( userId: string, eventId: number ) => {
    try {
        const created = await createUserEvent( userId, eventId )
        return created
    } catch ( error: any ) {
        throw new Err( error?.code || 500, error?.message || error )
    }
}
export const deleteUserEventService = async ( userId: string, eventId: number ) => {
    try {
        const deleted = await deleteUserEvent( userId, eventId )
        return deleted > 0
    } catch ( error: any ) {
        throw new Err( error?.code || 500, error?.message || error )
    }
}

export const getUserEventsService = async ( userId: string, query?: any ) => {
    try {
        return await getUserEvents( userId, query )
    } catch ( error: any ) {
        throw new Err( error?.code || 500, error?.message || error )
    }
}

export const updateUserEventsService = async ( userId: string, eventId: number ) => {
    try {// buscar relação em attendees; se encontrar, remover, senão, adicionar
        const events = await getUserEvents( userId )
        const found = events?.find( evt => evt.id === eventId )
        if ( found ) {
            return await deleteUserEventService( userId, eventId )
        } else {
            return await createUserEventService( userId, eventId )
        }
    } catch ( error: any ) {
        throw new Err( error?.code || 500, error?.message || error )
    }
}

export const getInstructorEventsService = async ( instructorId: string ) => {
    try {
        return await getEventsByInstructorId( instructorId )
    } catch ( error: any ) {
        throw new Err( error?.code || 500, error?.message || error )
    }
}

export const updateIsPresentService = async ( userId: string, eventId: number ) => {
    try {
        await updateIsPresent( userId, eventId )
    } catch ( error: any ) {
        throw new Err( error?.code || 500, error?.message || error )
    }
}
