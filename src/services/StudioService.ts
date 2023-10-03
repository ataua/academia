import { IStudio } from "@/types/models";
import { Model } from "sequelize";
import { createStudio, deleteStudio, getStudioById, getStudios, updateStudio } from '../repositories/StudioRepository';

export const createStudioService = async ( studioData: IStudio ): Promise<Model<IStudio>> => {
    try {
        return await createStudio( studioData )
    } catch ( error ) {
        throw error
    }
}

export const getStudioByIdService = async ( id: number ): Promise<Model<IStudio> | null> => {
    try {
        return await getStudioById( id )
    } catch ( error ) {
        throw error
    }
}

export const getStudiosService = async (): Promise<Model<IStudio>[]> => {
    try {
        return await getStudios()
    } catch ( error ) {
        throw error
    }
}

export const deleteStudioService = async ( id: number ): Promise<number> => {
    try {
        return await deleteStudio( id )
    } catch ( error ) {
        throw error
    }
}

export const updateStudioService = async ( id: number, studioData: IStudio ): Promise<Model<IStudio> | null> => {
    try {
        return await updateStudio( id, studioData )
    } catch ( error ) {
        throw error
    }
}
