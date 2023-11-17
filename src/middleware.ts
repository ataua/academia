import { withAuth } from 'next-auth/middleware'
import { NextResponse } from 'next/server'

export default withAuth(
    ( req ) => {
        const isAdmin = req.nextauth.token?.role === 'admin'
        const adminRoutes = req.nextUrl.pathname.includes( '/admin' )
        if ( !isAdmin && adminRoutes ) {
            return NextResponse.redirect( new URL( `/unauthorized`, process.env.NEXTAUTH_URL ) )
        }

        const isInstructor = ( req.nextauth.token?.role === 'instructor' || req.nextauth.token?.role === 'admin' )
        const instructorRoutes = req.nextUrl.pathname.includes( '/instructor' )
        if ( !isInstructor && instructorRoutes ) {
            return NextResponse.redirect( new URL( `/unauthorized`, process.env.NEXTAUTH_URL ) )
        }

        const isLoggedIn = !!req.nextauth.token?.role
        if ( !isLoggedIn && req.nextUrl.pathname !== process.env.NEXTAUTH_URL || !req.nextUrl.pathname.startsWith( `${ process.env.NEXT_PUBLIC_API_URL }/auth` ) || req.nextUrl.pathname !== `${ process.env.NEXT_PUBLIC_API_URL }/users/email` || req.nextUrl.pathname !== `${ process.env.NEXT_PUBLIC_API_URL }/users` || req.nextUrl.pathname !== `${ process.env.NEXT_PUBLIC_API_URL }/images` ) {
            return NextResponse.redirect( new URL( `/unauthorized`, process.env.NEXTAUTH_URL ) )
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

export const config = {
    matcher: [ '/admin/:path*', '/instructor/:path*', '/user/:path*' ]
}
