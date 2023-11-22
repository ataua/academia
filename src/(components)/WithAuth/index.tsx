import { useRouter } from 'next/router';
import { Suspense, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useToaster } from '@/(context)/toasterctx';
import Loading from '../Loading';

const WithAuth = ( { role, children }: { role: 'user' | 'admin' | 'instructor', children: JSX.Element[] | JSX.Element } ) => {
    const { data: session, status } = useSession( {
        required: true,
        onUnauthenticated: () => router.push( '/unauthorized' )
    } );
    const { setToast } = useToaster()
    const router = useRouter();

    const isAdmin = session?.user.role === 'admin'
    const isInstructor = session?.user.role.startsWith( 'instructor' ) || isAdmin
    const isLoggedIn = isInstructor || session?.user.role === 'user'

    const isAuthorized = (
        ( role === 'admin' && isAdmin ) ||
        ( role === 'instructor' && isInstructor ) ||
        ( role === 'user' && isLoggedIn )
    )
    console.log( isAdmin, isInstructor, isLoggedIn, session?.user.role )


    useEffect( () => {
        if ( !session ) {
            setToast( {
                message: 'Por favor, faça o login.',
                intent: 'warning',
                icon: 'warning-sign'
            } )
            router.push( '/' );
        } else if ( !isAuthorized ) {
            router.push( '/unauthorized' );
        }
    }, [ session, isAuthorized, router, setToast, isAdmin, isInstructor, isLoggedIn, ] );

    return (
        <Suspense fallback={ <Loading /> }>{
            status === 'loading' && <Loading /> ||
            isAuthorized && children
        }</Suspense>
    )
};

export default WithAuth;
