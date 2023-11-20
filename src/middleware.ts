import { NextRequestWithAuth, withAuth } from 'next-auth/middleware'
import { NextResponse } from 'next/server'

export default withAuth(
    function middleware ( req: NextRequestWithAuth ) {
        const isAdmin = req.nextauth.token?.role === 'admin'
        const isInstructor = ( req.nextauth.token?.role === 'instructor' || isAdmin )
        const isLoggedIn = req.nextauth.token?.role !== ''

        const adminRoutes = req.nextUrl.pathname.includes( '/admin' )
        const instructorRoutes = req.nextUrl.pathname.includes( '/instructor' )
        const openRoutes = [ '/images', '/unauthorized', ].some( route => req.nextUrl.pathname.startsWith( route ) ) || req.nextUrl.pathname === '/users' && ( req.method === 'POST' ) || req.method === 'OPTIONS'

        if (
            ( !isAdmin && adminRoutes ) ||
            ( !isInstructor && instructorRoutes ) ||
            ( !isLoggedIn && !openRoutes )
        ) {
            return NextResponse.rewrite( new URL( '/unauthorized', req.url ) )
        }

        return NextResponse.next()
    },
    {
        callbacks: {
            authorized: ( { token } ) => {
                return token?.role !== ''
            }
        }
    }
)

export const config = {
    matcher: [ '/admin/:path*', '/usuario/:path*', '/instrutor/:path*' ]
}
