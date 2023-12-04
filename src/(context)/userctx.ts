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
    loading: boolean
}>( {
    user: defaultUser,
    setUser: () => { },
    loading: true
} );

export const useUser = () => useContext( UserCtx )
