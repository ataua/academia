import { useSession } from 'next-auth/react';
import { useEffect, useState } from 'react';
import { UserCtx, defaultUser } from './userctx';

const UserContext = ( { children }: { children: React.ReactNode } ) => {
    const [ user, setUser ] = useState( defaultUser )
    const { data: session } = useSession()

    useEffect( () => {
        if ( session?.user?.email ) {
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
                    }
                } )
        } else {
            setUser( defaultUser )
        }
    }, [ session, setUser ] )

    return (
        <UserCtx.Provider value={ { user, setUser } }>
            { children }
        </UserCtx.Provider>
    );
}
export default UserContext;
