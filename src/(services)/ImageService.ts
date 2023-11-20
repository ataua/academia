import Err from "@/lib/err";
import { createImage, deleteImage, getImageById, updateImage } from "@/(repositories)/ImageRepository";
import { IImage } from "@/(types)/models";
import sharp from 'sharp';
import { promises as fs } from 'fs'
import { IFields, IFiles } from "@/(routes)/CreateImageRoute";

export const createImageService = async ( fields: IFields, files: IFiles ) => {
    try {
        const [ name = 'Imagem.webp', img ] = [
            fields?.name?.[ 0 ],
            files?.image?.[ 0 ]
        ]
        let data: Buffer | null = null
        if ( img ) {
            const fileBuffer = await fs.readFile( img.filepath );
            data = await sharp( fileBuffer )
                .resize( { width: 120, height: 120, fit: 'outside' } )
                .webp()
                .toBuffer()
        }
        const imageData = { name, data }

        const imageId = await createImage( imageData as IImage )
        if ( imageId === 0 ) {
            throw new Err( 500, 'Error creating image (0)' )
        }
        return imageId
    } catch ( error: any ) {
        if ( error.code ) throw error
        throw new Err( 500, 'Error creating image' )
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

export const updateImageService = async ( imageId: number, imageData: IImage ) => {
    try {
        return await updateImage( imageId, imageData )
    } catch ( error: any ) {
        if ( error.code ) throw error
        throw new Err( 500, 'Internal server error' )
    }
}
