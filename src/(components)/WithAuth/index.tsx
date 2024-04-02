"use client"
import { memo, useMemo } from 'react';
import Loading from '../Loading';
import Unauthorized from '../Unauthorized';
import { useSession } from 'next-auth/react';

const WithAuth = memo( (
    { role, children }: {
        role: 'user' | 'admin' | 'instructor',
        children: JSX.Element[] | JSX.Element
    }
) => {
    const { data: session, status } = useSession()

    const isAuthorized = useMemo( () => {
        const isAdmin = session?.user?.isAdmin
        const isInstructor = session?.user?.role.startsWith( 'instructor' ) || isAdmin
        const isLoggedIn = isInstructor || session?.user?.role === 'user'

        return ( role === 'admin' && isAdmin ) ||
            ( role === 'instructor' && isInstructor ) ||
            ( role === 'user' && isLoggedIn )
    }, [ session?.user, role ] )

    return status === 'loading' ? <Loading /> : isAuthorized ? children : <Unauthorized role={ session?.user?.role as string } />
} )
WithAuth.displayName = 'WithAuth';

export default WithAuth;
