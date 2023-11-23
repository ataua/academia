import { Suspense, useEffect, useState } from 'react';
import { useToaster } from '@/(context)/toasterctx';
import Loading from '../Loading';
import Unauthorized from '../Unauthorized';
import { useUser } from '@/(context)/userctx';

const WithAuth = (
    { role, children }: {
        role: 'user' | 'admin' | 'instructor',
        children: JSX.Element[] | JSX.Element
    }
) => {
    const { setToast } = useToaster()
    const { user } = useUser()

    const isAdmin = user!.role as string === 'admin'
    const isInstructor = ( user.role as string ).startsWith( 'instructor' ) || isAdmin
    const isLoggedIn = isInstructor || user!.role as string === 'user'
    const [ toasted, setToasted ] = useState( false )

    const isAuthorized = !user || !user.role ||
        ( role === 'admin' && isAdmin ) ||
        ( role === 'instructor' && isInstructor ) ||
        ( role === 'user' && isLoggedIn )

    if ( !isAuthorized && !toasted ) {
        setToasted( true )
        setToast( {
            message: 'Por favor, faça o login.',
            intent: 'warning',
            icon: 'warning-sign'
        } )
    }

    return (
        <Suspense fallback={ <Loading /> }>
            { isAuthorized ? children : <Unauthorized role={ user.role as string } /> }
        </Suspense>
    )
};

export default WithAuth;
