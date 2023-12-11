import { signOut, useSession } from 'next-auth/react';
import { useEffect, useState } from 'react';
import { UserCtx, defaultUser } from './userctx';
import api from '@/(lib)/axios';

const UserContext = ( { children }: { children: React.ReactNode } ) => {
    const [ user, setUser ] = useState( defaultUser )
    const { data: session, update } = useSession()
    const [ loading, setLoading ] = useState( true )

    useEffect( () => {
        if ( !!session?.user?.email && ( session?.user?.email !== user.email ) ) {
            api.client.post(
                `/users/email/`,
                { email: session?.user?.email }
            )
                .then( ( { data: userData } ) => {
                    if ( userData.id ) {
                        setUser( userData )
                    } else {
                        signOut( { redirect: false, callbackUrl: "/" } )
                    }
                } )
                .catch( ( error ) => {
                    console.log( error )
                    update( defaultUser )
                    setUser( defaultUser )
                } )
                .finally( () => {
                    setLoading( false )
                } )
        }
    }, [ session, setUser, update, user ] )

    return (
        <UserCtx.Provider value={ { user, setUser, loading } }>
            { children }
        </UserCtx.Provider>
    );
}
export default UserContext;
