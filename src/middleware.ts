import { NextApiRequest, NextApiResponse } from "next"
import { getSession } from 'next-auth/react'

export const isAdminOrInstructor = async ( req: NextApiRequest, res: NextApiResponse, next: Function ) => {
    try {
        const session = await getSession( { req } )
        const userRole = session?.user?.role

        if ( userRole === 'admin' || userRole === 'instructor' ) {
            return next
        } else {
            return res.status( 403 ).json( { error: 'Unauthorized' } )
        }
    } catch ( error ) {
        return res.status( 500 ).json( { error: 'Internal server error' } )
    }
}

export const config = {
    matcher: [
        '/admin/:path*',
        '/intrutor/:path*',
        '/cadastro/:path*',
        '/aluno/:path*'
    ]
}
