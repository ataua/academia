import Err from "@/lib/err";
import { ImageModel } from "@/models/ImageModel";
import { IImage } from "@/types/models";

export const createImage = async ( imageData: IImage ) => {
    return await ImageModel.create( imageData, { returning: true } )
}

export const getImageById = async ( imageId: number ) => {
    return await ImageModel.findByPk( imageId )
}

export const deleteImage = async ( imageId: number ) => {
    return await ImageModel.destroy( { where: { id: imageId } } )
}

export const updateImage = async ( imageId: number, imageData: IImage ) => {
    const image = await ImageModel.findByPk( imageId )
    if ( !image ) throw new Err( 404, 'Not found' )
    await image.update( imageData )
    await image.save()
    const updated = image.get( { plain: true } )
    return updated
}
