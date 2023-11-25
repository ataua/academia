"use client"
import { Suspense, memo, useEffect, useMemo, useState } from 'react';
import { useToaster } from '@/(context)/toasterctx';
import { useUser } from '@/(context)/userctx';
import Loading from '../Loading';
import Unauthorized from '../Unauthorized';

const WithAuth = (
    { role, children }: {
        role: 'user' | 'admin' | 'instructor',
        children: JSX.Element[] | JSX.Element
    }
) => {
    const { user } = useUser()
    const { setToast } = useToaster()
    const [ toasted, setToasted ] = useState( false );

    const isAuthorized = useMemo( () => {
        const isAdmin = user!.role as string === 'admin'
        const isInstructor = ( user.role as string ).startsWith( 'instructor' ) || isAdmin
        const isLoggedIn = isInstructor || user!.role as string === 'user'

        return !user || !user.role ||
            ( role === 'admin' && isAdmin ) ||
            ( role === 'instructor' && isInstructor ) ||
            ( role === 'user' && isLoggedIn )
    }, [ user, role ] )

    useEffect( () => {
        if ( !isAuthorized && !toasted ) {
            setToast( {
                message: 'Por favor, faça o login.',
                intent: 'warning',
                icon: 'warning-sign',
                key: Date.now()
            } )
            setToasted( true );
        }
    }, [ isAuthorized, toasted, setToast ] );

    return (
        <Suspense fallback={ <Loading /> }>
            { isAuthorized ? children : <Unauthorized role={ user.role as string } /> }
        </Suspense>
    )
};

export default memo( WithAuth );
