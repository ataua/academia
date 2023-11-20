import { signOut, useSession } from 'next-auth/react';
import { useEffect, useState } from 'react';
import { UserCtx, defaultUser } from './userctx';

const UserContext = ( { children }: { children: React.ReactNode } ) => {
    const [ user, setUser ] = useState( defaultUser )
    const { data: session, update } = useSession()

    useEffect( () => {
        try {
            if ( !!session?.user?.email && ( session?.user?.email !== user.email ) ) {
                fetch( `${ process.env.NEXT_PUBLIC_API_URL }/users/email/`, {
                    method: 'POST',
                    headers: { "Content-Type": "application/json; charset=UTF-8" },
                    body: JSON.stringify( {
                        email: session?.user?.email
                    } )
                }, )
                    .then( data => data.json() )
                    .then( userData => {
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
