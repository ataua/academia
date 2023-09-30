import { useSession, signIn, signOut } from 'next-auth/react'
import Image from 'next/image'
import Om from '@public/assets/images/om.jpg'
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useUser } from '@/context/UserContext';
import api from '@/lib/axios';
import useSWR from 'swr';

const Header = () => {
    const { data: session } = useSession();
    const { user, setUser } = useUser()
    const [ show, setShow ] = useState( false );
    const { data, error, isLoading } = useSWR( '/users/email', async ( userRoute ) => {
        if ( !session?.user ) { return null }
        const { data: fetchUser } = await api.post( userRoute, {
            // email: session?.user?.email
            email: 'teste@teste.com'
        } )
        console.log( fetchUser )
        setUser( fetchUser )
        return fetchUser
    } )

    const handleShow = () => {
        setShow( !show )
    }

    const handleSignin = () => {
        signIn();
    };

    const handleSignout = () => {
        signOut();
    };

    return (
        <>
            { session && (
                <ul className={ `absolute end-2 flex flex-col rounded-b-2xl py-3 px-6 bg-gradient-to-br from-purple-600 via-pink-600 to-pink-600 transition-all ease-in-out duration-[280ms] z-10
            ${ show ? 'top-[96px]' : '-top-[100%]' }` }
                >
                    <li className='w-100 text-center hover:text-white'>
                        <Link href='/cadastro' className='w-100 text-center'>Cadastro</Link>
                    </li>
                </ul>
            ) }
            <header className='p-2 bg-gradient-to-r from-indigo-800 via-purple-600 to-pink-600 sticky top-0 z-50'>
                <ul className=" w-100 flex flex-row gap-8 align-middle text-center list-none uppercase font-bold">
                    <li className="mr-auto">
                        <Link href="/">
                            <Image
                                src={ Om }
                                width={ 80 }
                                height={ 80 }
                                alt="logo"
                                className='rounded-md'
                                priority
                            />
                        </Link>
                    </li>

                    <li className='flex'>
                        <Link className='my-auto text-slate-200 hover:text-orange-200' href="/">About</Link>
                    </li>

                    <li className='flex'>
                        <button
                            onClick={
                                session ? handleSignout : handleSignin }
                            className="my-auto px-6 py-4 rounded-2xl bg-gradient-to-br from-indigo-300 to-indigo-400 hover:from-indigo-200 hover:to-indigo-400 text-gray-800 font-bold uppercase "
                        >
                            { session ? 'sair' : 'login' }
                        </button>
                    </li>

                    { session?.user?.image && (
                        <li className="flex">
                            <Image
                                src={ session.user.image }
                                width={ 80 }
                                height={ 80 }
                                alt="logo"
                                className='rounded-full drop-shadow-[2px_3px_0_rgb(255_165_0)] hover:cursor-pointer'
                                onClick={ handleShow }
                                priority
                            />
                        </li>
                    ) }
                </ul>
            </header>
        </>
    )
}

export default Header
