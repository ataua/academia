import { IUser } from '@/types/models';
import { Dispatch, SetStateAction, createContext, useContext, useState } from 'react';


export const defaulUser: IUser = {
    name: '',
    email: '',
}

export const UserCtx = createContext<{
    user: IUser;
    setUser: Dispatch<SetStateAction<IUser>>;
}>( {
    user: defaulUser,
    setUser: () => { },
} );

export const useUser = () => useContext( UserCtx )


const UserContext = ( { children }: { children: React.ReactNode } ) => {
    const [ user, setUser ]: [ IUser, Dispatch<SetStateAction<IUser>> ] = useState( defaulUser )

    return (
        <UserCtx.Provider value={ { user, setUser } }>
            { children }
        </UserCtx.Provider>
    );
}
export default UserContext;
