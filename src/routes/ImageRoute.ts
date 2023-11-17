import Err from "@/lib/err";
import { deleteImageService, getImageService, updateImageService } from "@/services/ImageService";
import { NextApiRequest, NextApiResponse } from "next";

export const deleteImageRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        let { imageId = '0' } = req.query
        if ( typeof imageId === 'object' ) {
            imageId = imageId[ 0 ]
        }
        const deleted = await deleteImageService( parseInt( imageId ) )
        if ( deleted != 0 ) {
            return res.status( 204 ).json( { message: 'No content' } )
        }
        return res.status( 404 ).json( { message: 'Not found' } )
    } catch ( error: any ) {
        if ( error.code ) throw error
        throw new Err( 500, 'Internal server error' )
    }
}

export const getImageRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        let { imageId = '0' } = req.query
        if ( typeof imageId === 'object' ) {
            imageId = imageId[ 0 ]
        }
        const image = await getImageService( parseInt( imageId ) )
        if ( image ) {
            res.setHeader( 'Content-Type', 'image/webp' )
            res.setHeader( 'Content-Disposition', `inline; filename="${ image.get( 'name' ) }.webp"` )
            return res.status( 200 ).send( image )
        }
        return res.status( 404 ).json( { message: 'Not Found' } )
    } catch ( error: any ) {
        if ( error.code ) throw error
        throw new Err( 500, 'Internal server error' )
    }
}

export const updateImageRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        let { imageId = '0' } = req.query
        if ( typeof imageId === 'object' ) {
            imageId = imageId[ 0 ]
        }
        const imageData = req.body
        return await updateImageService( parseInt( imageId ), imageData )
    } catch ( error: any ) {
        if ( error.code ) throw error
        throw new Err( 500, 'Internal server error' )
    }
}
