import Err from "@/lib/err";
import { createImageService, deleteImageService, getImageService, updateImageService } from "@/services/ImageService";
import { getUserService } from "@/services/UserService";
import { NextApiRequest, NextApiResponse } from "next";

export const createImageRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        const image = createImageService( req.body )
        return res.status( 200 ).json( image )
    } catch ( error: any ) {
        if ( error.code ) throw error
        throw new Err( 500, 'Internal server error' )
    }
}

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
        res.setHeader( 'Content-Type', 'image/webp' )
        return res.status( 200 ).send( image )
    } catch ( error: any ) {
        if ( error.code ) throw error
        throw new Err( 500, 'Internal server error' )
    }
}

export const getUserImageRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        let { userId = '0' } = req.query
        if ( typeof userId === 'object' ) {
            userId = userId[ 0 ]
        }
        if ( !userId ) {
            return res.status( 400 ).json( { message: 'userId is mandatory' } )
        }
        const user = await getUserService( userId )
        // @ts-ignore
        if ( user && user.image ) {
            res.setHeader( 'Content-Type', 'image/webp' )
            return res.send( user.get( 'image' ) )
        }
        return res.status( 404 ).json( { message: 'Not found.' } )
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
