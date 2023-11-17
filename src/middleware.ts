import { withAuth } from 'next-auth/middleware'
import { NextResponse } from 'next/server'

const checkRole = withAuth(
    ( req ) => {
        const isAdmin = req.nextauth.token?.role === 'admin'
        const adminRoutes = req.nextUrl.pathname.includes( '/admin' )
        if ( !isAdmin && adminRoutes ) {
            return NextResponse.redirect( new URL( '/', req.url ) )
        }

        const isInstructor = ( req.nextauth.token?.role === 'instructor' || req.nextauth.token?.role === 'admin' )
        const instructorRoutes = req.nextUrl.pathname.includes( '/instructor' )
        if ( !isInstructor && instructorRoutes ) {
            return NextResponse.redirect( new URL( '/unauthorized', req.url ) )
        }

        const isLoggedIn = !!req.nextauth.token?.role
        if ( !isLoggedIn && req.nextUrl.pathname !== '/' ) {
            return NextResponse.redirect( new URL( '/unauthorized', req.url ) )
        }
        return NextResponse.next()
    },
    {
        callbacks: {
            authorized: ( { token } ) => {
                return !!token
            }
        }
    }
)

export default checkRole
