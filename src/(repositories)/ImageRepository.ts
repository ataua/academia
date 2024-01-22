import Err from "@/(lib)/err";
import { ImageModel } from "@/(models)/ImageModel";
import { IImage } from "@/(types)/models";

export const createImage = async ( imageData: IImage ): Promise<number> => {
    const createdImage = await ImageModel.create( imageData )
    return ( await createdImage.get( 'id' ) as number ) || 0
}

export const getImageById = async ( imageId: number ) => {
    return await ImageModel.findByPk( imageId )
}

export const deleteImage = async ( imageId: number ) => {
    return await ImageModel.destroy( { where: { id: imageId } } )
}

export const updateImage = async ( imageId: number, imageData: IImage ): Promise<number> => {
    const image = await ImageModel.findByPk( imageId )
    if ( !image ) throw new Err( 404, 'Não encontrado' )
    await image.update( imageData )
    await image.save()
    return ( image.get( 'id' ) as number ) || 0
}
