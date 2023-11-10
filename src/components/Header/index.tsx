import { useState } from 'react';
import { signOut } from 'next-auth/react'
import Image from 'next/image'
import DefaultUserImage from '@public/assets/images/default_profile.jpg'
import Om from '@public/assets/images/om.jpg'
import Link from 'next/link';
import { useUser, defaultUser } from '@/context/UserContext';

const Header = () => {
    const { user, setUser } = useUser()
    const [ show, setShow ] = useState( false );

    const handleShow = () => {
        setShow( !show )
    }

    const handleSignOut = () => {
        // setUser( defaultUser )
        signOut( { redirect: true, callbackUrl: "/" } )
    }

    return (
        <>
            { user.name && (
                <ul className={ `absolute end-2 flex flex-col rounded-b-2xl py-3 px-6 bg-gradient-to-br from-sky-700 to-purple-500  transition-all ease-in-out duration-[280ms] z-10 ${ show ? 'top-[96px]' : '-top-[100%]' }` }
                >
                    <li className='w-100 text-center hover:text-white'>
                        <Link href='/cadastro' className='w-100 text-center'>Cadastro</Link>
                    </li>
                    <hr className='my-1' />
                    <li>
                        <button onClick={ handleSignOut } className='hover:text-white w-100 text-center'>Sair</button>
                    </li>
                </ul>
            ) }
            <header className='p-2 bg-gradient-to-br from-sky-700 to-purple-500 sticky top-0 z-50'>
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

                    {/* { user?.isInstructor &&
                        <li className='flex'>
                            <Link className='my-auto text-slate-200 hover:text-orange-200' href="/instructor">instrutor</Link>
                        </li>
                    }

                    { user?.isAdmin &&
                        <li className='flex'>
                            <Link className='my-auto text-slate-200 hover:text-orange-200' href="/admin">admin</Link>
                        </li>
                    } */}

                    {//@ts-ignore
                        user.name &&
                        <li className="flex">
                            <Image
                                //@ts-ignore
                                src={ user?.image ?? DefaultUserImage }
                                width={ 80 }
                                height={ 80 }
                                alt={ user.name }
                                className='rounded-full drop-shadow-[2px_3px_0_rgb(255_165_0)] hover:cursor-pointer'
                                onClick={ handleShow }
                                priority
                            />
                        </li>
                    }
                </ul>
            </header>
        </>
    )
}

export default Header
