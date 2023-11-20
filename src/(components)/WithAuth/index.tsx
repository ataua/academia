import { useRouter } from 'next/router';
import { Suspense, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import Loading from '../Loading';

const WithAuth = ( { role, children }: { role: 'user' | 'admin' | 'instructor', children: JSX.Element[] | JSX.Element } ) => {
    const { data: session, status } = useSession( {
        required: true,
        onUnauthenticated: () => router.push( '/unauthorized' )
    } );
    const router = useRouter();

    const isAdmin = session?.user.role === 'admin'
    const isInstructor = ( session?.user.role === 'instructor' || isAdmin )
    const isLoggedIn = session?.user.role !== ''

    const isAuthorized = (
        role === 'admin' && isAdmin ||
        role === 'instructor' && isInstructor ||
        role === 'user' && isLoggedIn
    )

    useEffect( () => {
        if ( !session ) {
            router.push( '/' );
        } else if ( !isAuthorized ) {
            router.push( '/unauthorized' );
        }
    }, [ session, isAuthorized, router ] );

    return (
        <Suspense fallback={ <Loading /> }>{
            status === 'loading' && <Loading /> ||
            isAuthorized && children
        }</Suspense>
    )
};

export default WithAuth;
