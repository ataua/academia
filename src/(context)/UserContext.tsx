import { signOut, useSession } from 'next-auth/react';
import { useEffect, useState } from 'react';
import { UserCtx, defaultUser } from './userctx';
import axios from 'axios';

const UserContext = ( { children }: { children: React.ReactNode } ) => {
    const [ user, setUser ] = useState( defaultUser )
    const { data: session, update } = useSession()

    useEffect( () => {
        try {
            if ( !!session?.user?.email && ( session?.user?.email !== user.email ) ) {
                axios.post(
                    `${ process.env.NEXT_PUBLIC_API_URL }/users/email/`,
                    { email: session?.user?.email }
                )
                    .then( ( { data: userData } ) => {
                        if ( userData.id ) {
                            setUser( userData )
                        } else {
                            signOut( { redirect: false, callbackUrl: "/" } )
                        }
                    } )
            }
        } catch ( error ) {
            console.log( error )
            update( defaultUser )
            setUser( defaultUser )
        }
    }, [ session, setUser, update, user ] )

    return (
        <UserCtx.Provider value={ { user, setUser } }>
            { children }
        </UserCtx.Provider>
    );
}
export default UserContext;
