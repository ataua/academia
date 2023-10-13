import Err from "@/lib/err";
import { createImage, deleteImage, getImageById, updateImage } from "@/repositories/ImageRepository";
import { IImage } from "@/types/models";

export const createImageService = async ( imageData: IImage ) => {
    try {
        if ( !imageData.alt ) {
            imageData.alt = "default profile image";
        }
        return await createImage( imageData )
    } catch ( error: any ) {
        if ( error.code ) throw error
        throw new Err( 500, 'Internal server error' )
    }
}

export const getImageService = async ( imageId: number ) => {
    try {
        return await getImageById( imageId )
    } catch ( error: any ) {
        if ( error.code ) throw error
        throw new Err( 500, 'Internal server error' )
    }
}

export const deleteImageService = async ( imageId: number ) => {
    try {
        return await deleteImage( imageId )
    } catch ( error: any ) {
        if ( error.code ) throw error
        throw new Err( 500, 'Internal server error' )
    }
}

export const updateImageService = async ( imageId: number, imageData:IImage ) => {
    try {
        return await updateImage( imageId, imageData )
    } catch ( error: any ) {
        if ( error.code ) throw error
        throw new Err( 500, 'Internal server error' )
    }
}
