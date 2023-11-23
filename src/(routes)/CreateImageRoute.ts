import Err from "@/lib/err";
import { createImageService } from "@/(services)/ImageService";
import { NextApiRequest, NextApiResponse } from "next";
import formidable, { Fields, Files } from 'formidable'

export interface IFields extends Fields<'name' | 'width' | 'height'> { }
export interface IFiles extends Files<'image'> { }

export const config = {
    api: {
        bodyParser: false
    }
}

export const createImageRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        const form = formidable( { allowEmptyFiles: true } );
        const { fields, files } = await new Promise<{ fields: IFields, files: IFiles }>( ( resolve, reject ) => {
            form.parse( req, ( err, fields: IFields, files: IFiles ) => {
                if ( err ) {
                    reject( err )
                } else {
                    resolve( { fields, files } );
                }
            } );
        } );
        if ( !files?.image?.length ) {
            return res.status( 400 ).json( { message: 'Nenhuma imagem fornecida' } )
        }
        const imageId = await createImageService( fields, files )
        if ( imageId ) {
            return res.status( 201 ).json( imageId )
        }
        throw new Err( 500, 'Internal server error' )
    } catch ( error: any ) {
        if ( error?.code ) throw error
        throw new Err( 500, 'Internal server error' )
    }
}
