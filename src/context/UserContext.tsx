import { IUser } from '@/types/models';
import { useSession } from 'next-auth/react';
import { Dispatch, SetStateAction, createContext, useContext, useEffect, useState } from 'react';

export const defaultUser: IUser = {
    name: '',
    email: '',
}

export const UserCtx = createContext<{
    user: IUser;
    setUser: Dispatch<SetStateAction<IUser>>;
}>( {
    user: defaultUser,
    setUser: () => { },
} );

export const useUser = () => useContext( UserCtx )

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
        }
        if ( !session ) {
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
