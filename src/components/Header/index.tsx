import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react'
import Image from 'next/image'
import DefaultUserImage from '@public/assets/images/default_profile.jpg'
import Om from '@public/assets/images/om.jpg'
import Link from 'next/link';
// import api from '@/lib/axios';
// import useSWR from 'swr';
// import { useUser } from '@/context/UserContext';

const Header = () => {
    const { data: session } = useSession();
    // const { user, setUser } = useUser()
    const [ show, setShow ] = useState( false );
    // const { data } = useSWR( 'api/v1/users/email', async ( userRoute ) => {
    //     if ( !user && session?.user ) {
    //         const { data: fetchUser } = await api.post( userRoute, {
    //             // email: session?.user?.email
    //             email: 'teste@teste.com'
    //         } )
    //         console.log( fetchUser )
    //         setUser( fetchUser )
    //         return fetchUser
    //     }
    //     return null
    // } )

    const handleShow = () => {
        setShow( !show )
    }

    useEffect( () => { console.log( JSON.stringify( session, null, 2 ) ) }, [ session ] )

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

                    {session?.user && <li className="flex">
                        <Image
                            src={ session?.user?.image ?? DefaultUserImage }
                            width={ 80 }
                            height={ 80 }
                            alt="logo"
                            className='rounded-full drop-shadow-[2px_3px_0_rgb(255_165_0)] hover:cursor-pointer'
                            onClick={ handleShow }
                            priority
                        />
                    </li>}
                </ul>
            </header>
        </>
    )
}

export default Header
