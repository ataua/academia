import { Model } from "sequelize";
import {
    createUser,
    getUserById,
    getUsers,
    getUserByEmail,
    getUserByEmailAndPassword,
    deleteUser,
    updateUser,
    getUserWithPassword
} from "../repositories/UserRepository";
import { IUser } from "../types/models";
import { hashPassword } from "@/lib/hash";
import { promises as fs } from 'fs'
import Err from "@/lib/err";
import sharp from 'sharp';
import { IFields, IFiles } from "@/routes/userRoute";

export const createUserService = async ( fields: IFields, files: IFiles ): Promise<Model<IUser>> => {
    try {
        const [ name = '', lastName = '', email = '', whatsapp = '', pwd = '', description = '', img ] = [
            fields?.name?.[ 0 ], fields?.lastName?.[ 0 ], fields?.email?.[ 0 ], fields?.whatsapp?.[ 0 ], fields?.password?.[ 0 ], fields?.description?.[ 0 ], files?.image?.[ 0 ]
        ]
        // converte imagem para salvar no DB
        let image: Buffer | null = null
        if( img) {
            const fileBuffer = await fs.readFile( img.filepath );
            image = await sharp( fileBuffer )
                .resize( { width: 120, height: 120, fit: 'outside' } )
                .webp()
                .toBuffer()
        }

        const userData = {
            name,
            lastName,
            email,
            whatsapp,
            description,
            isAdmin: false,
            isInstructor: false,
            password: await hashPassword( pwd ),
            ...( image && { image } )
        }
        return await createUser( userData )
    } catch ( error: any ) {
        if ( error.code ) throw error
        throw new Err( 500, error.message )
    }
}

export const getUsersService = async () => {
    try {
        return await getUsers()
    } catch ( error: any ) {
        if ( error.code ) throw error
        throw new Err( 500, error.message )
    }
}

export const updateUserService = async ( userData: IUser, id: string ): Promise<IUser | null> => {
    try {
        if ( userData.email ) {
            const userByEmail = await getUserByEmail( userData.email )
            if ( userByEmail && userByEmail.id !== id ) {
                throw new Err( 400, 'Email already in use' )
            }
        }
        if ( userData.password ) {
            userData.password = await hashPassword( userData.password )
        }
        const updatedUser = await updateUser( userData, id )
        return updatedUser
    } catch ( error: any ) {
        if ( error.code ) throw error
        throw new Err( 500, error.message )
    }
}

export const getUserService = async ( id: string ): Promise<Model<IUser> | null> => {
    try {
        return await getUserById( id )
    } catch ( error: any ) {
        if ( error.code ) throw error
        throw new Err( 500, error.message )
    }
}

export const getUserImageService = async ( id: string ): Promise<Blob | null> => {
    try {
        const user = await getUserById( id )
        if ( user ) {
            // pega imagem para enviar pro frontend
            const image = user.get( 'image' )
            if ( image ) {
                return image as Blob
            }
        }
        return null
    } catch ( error: any ) {
        if ( error.code ) throw error
        throw new Err( 500, error.message )
    }
}

export const getUserByEmailAndPasswordService = async ( email: string, password: string ): Promise<IUser | null> => {
    try {
        return await getUserByEmailAndPassword( email, password )
    } catch ( error: any ) {
        if ( error.code ) throw error
        throw new Err( 500, error.message )
    }
}

export const getUserByEmailService = async ( email: string ): Promise<IUser | null> => {
    try {
        return await getUserByEmail( email )
    } catch ( error: any ) {
        if ( error.code ) throw error
        throw new Err( 500, error.message )
    }
}

export const deleteUserService = async ( id: string ): Promise<number> => {
    try {
        return await deleteUser( id )
    } catch ( error: any ) {
        if ( error.code ) throw error
        throw new Err( 500, error.message )
    }
}
