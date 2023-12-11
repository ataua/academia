"use client"
import { Suspense, memo, useEffect, useMemo, useState } from 'react';
import { useToaster } from '@/(context)/toasterctx';
import Loading from '../Loading';
import Unauthorized from '../Unauthorized';
import { useSession } from 'next-auth/react';

const WithAuth = (
    { role, children }: {
        role: 'user' | 'admin' | 'instructor',
        children: JSX.Element[] | JSX.Element
    }
) => {
    const { data: session, status } = useSession()
    const { setToast } = useToaster()
    const isAuthorized = useMemo( () => {
        const isAdmin = session?.user!.role as string === 'admin'
        const isInstructor = ( session?.user.role as string ).startsWith( 'instructor' ) || isAdmin
        const isLoggedIn = isInstructor || session?.user!.role as string === 'user'

        return !session?.user || !session?.user.role ||
            ( role === 'admin' && isAdmin ) ||
            ( role === 'instructor' && isInstructor ) ||
            ( role === 'user' && isLoggedIn )
    }, [ session?.user, role ] )

    useEffect( () => {
        if ( !isAuthorized && status !== 'loading' ) {
            setToast( {
                message: 'Por favor, faça o login.',
                intent: 'warning',
                icon: 'warning-sign',
                key: Date.now()
            } )
        }
    }, [ isAuthorized, setToast, status ] );

    return status === 'loading' ? <Loading /> : isAuthorized ? children : <Unauthorized role={ session?.user.role as string } />

};

export default memo( WithAuth );
