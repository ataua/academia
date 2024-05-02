import { IStudio } from "@/(types)/models";
import { Model } from "sequelize";
import { createStudio, deleteStudio, getStudioById, getStudios, updateStudio } from '@/(repositories)/StudioRepository';
import Err from "@/(lib)/err";

export const createStudioService = async ( studioData: IStudio ) => {
    try {
        return await createStudio( studioData )
    } catch ( error: any ) {
        if ( error?.code ) throw error
        throw new Err( error?.code || 500, error?.message )
    }
}

export const getStudioByIdService = async ( id: number ) => {
    try {
        return await getStudioById( id )
    } catch ( error: any ) {
        if ( error?.code ) throw error
        throw new Err( error?.code || 500, error?.message )
    }
}

export const getStudiosService = async () => {
    try {
        return await getStudios()
    } catch ( error: any ) {
        if ( error?.code ) throw error
        throw new Err( error?.code || 500, error?.message )
    }
}

export const deleteStudioService = async ( id: number ) => {
    try {
        return await deleteStudio( id )
    } catch ( error: any ) {
        if ( error?.code ) throw error
        throw new Err( error?.code || 500, error?.message )
    }
}

export const updateStudioService = async ( id: number, studioData: IStudio ) => {
    try {
        return await updateStudio( id, studioData )
    } catch ( error: any ) {
        if ( error?.code ) throw error
        throw new Err( error?.code || 500, error?.message )
    }
}
