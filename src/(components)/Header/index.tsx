import Image from 'next/image'
import DefaultUserImage from '@public/assets/images/default_profile.jpg'
import Om from '@public/assets/images/om.jpg'
import Link from 'next/link';
import { useState } from 'react';
import { signOut } from 'next-auth/react'
import { ImExit } from 'react-icons/im'
import { Button } from '@blueprintjs/core';
import { useUser } from '@/(context)/userctx';

const Header = () => {
    const { user } = useUser()
    const [ show, setShow ] = useState( false );

    const handleShow = () => {
        setShow( !show )
    }

    const handleSignOut = () => {
        signOut( { redirect: true, callbackUrl: "/" } )
    }

    return (
        <>
            <header className='bg-gradient-to-br from-sky-700 to-purple-500 sticky top-0 z-50'>
                <ul className="p-4 w-100 flex flex-row gap-8 align-middle text-center list-none uppercase font-bold bg-gradient-to-br from-sky-700 to-purple-500 z-100">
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

                    { user.id &&
                        <li className="flex z-10">
                            <Image
                                src={ user.imageId ? `${ process.env.NEXT_PUBLIC_API_URL }/images/${ user.imageId }` : DefaultUserImage }
                                // src={ DefaultUserImage }
                                width={ 80 }
                                height={ 80 }
                                alt={ user.name }
                                className='w-[80px] h-[80px] max-h-[80px] max-w-[80px] object-cover rounded-full drop-shadow-[2px_3px_0_rgb(255_165_0)] hover:cursor-pointer'
                                onClick={ handleShow }
                                priority
                            />
                        </li>
                    }
                </ul>
                { user.id && (
                    <ul className={ `absolute end-2 flex flex-col rounded-b-2xl py-3 px-6 bg-gradient-to-br from-sky-700 to-purple-500 transition-all ease-in-out duration-[280ms] -z-10 ${ show ? 'top-[100%]' : '-top-[100%]' }` }
                    >
                        <li className='w-100 text-center'>
                            <Link
                                href='/recursos'
                                className='w-100 text-center text-white hover:text-lime-200'
                            >Recursos</Link>
                        </li>
                        <hr className='my-1' />
                        <li>
                            <Button
                                onClick={ handleSignOut }
                                icon={ <ImExit /> }
                                type='button'
                                fill large
                                intent='danger'
                                className='rounded-md'
                            >Sair</Button>
                        </li>
                    </ul>
                ) }
            </header>
        </>
    )
}

export default Header
