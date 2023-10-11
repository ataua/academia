import { ImageModel } from "@/models/ImageModel";
import { IImage } from "@/types/models";

export const createImage = async ( imageData: IImage ) => {
    return await ImageModel.create( imageData )
}

export const getImageById = async ( imageId: number ) => {
    return await ImageModel.findByPk( imageId )
}

export const deleteImage = async ( imageId: number ) => {
    return await ImageModel.destroy( { where: { id: imageId } } )
}
