import multer from 'multer'
import path from 'path'

const storage = multer.diskStorage( {
    destination: ( req, file, cb ) => {
        cb( null, '../../public/assets/images' )
    },
    filename: ( req, file, cb ) => {
        cb( null, `${ Date.now().toString() }.${ path.extname( file.originalname ) }` )
    }
} )

const upload = multer( { storage } )

export default upload
