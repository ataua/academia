import Err from "@/lib/err";
import { getUserById } from "@/repositories/UserRepository";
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
        let { userId = '0' } = req.query
        if ( typeof userId === 'object' ) {
            userId = userId[ 0 ]
        }
        const user = await getUserService( userId )
        const imageId = user?.get( 'imageId' ) as number | null
        if ( !user || !imageId ) {
            throw new Err( 404, 'Not found' )
        }
        await deleteImageService( imageId )
        return res.status( 204 ).json( { message: 'No content' } )
    } catch ( error: any ) {
        if ( error.code ) throw error
        throw new Err( 500, 'Internal server error' )
    }
}

export const getImageRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        let { userId = '0' } = req.query
        if ( typeof userId === 'object' ) {
            userId = userId[ 0 ]
        }
        const user = await getUserById( userId )
        const imageId = user?.get( 'imageId' ) as number | null
        if ( !user || !imageId ) {
            throw new Err( 404, 'Not found' )
        }
        const image = await getImageService( imageId )
        return res.status( 200 ).json( image )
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
