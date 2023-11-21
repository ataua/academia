import { Dispatch, SetStateAction, createContext, useContext } from 'react';
import { IUser } from '@/(types)/models';

export const defaultUser: IUser = {
    name: '',
    email: '',
    role: 'gest'
}

export const UserCtx = createContext<{
    user: IUser;
    setUser: Dispatch<SetStateAction<IUser>>;
}>( {
    user: defaultUser,
    setUser: () => { },
} );

export const useUser = () => useContext( UserCtx )
