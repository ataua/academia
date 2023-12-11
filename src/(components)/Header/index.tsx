import Image from 'next/image'
import DefaultUserImage from '@public/assets/images/default_profile.jpg'
import Om from '@public/assets/images/om.jpg'
import Link from 'next/link';
import { signOut, useSession } from 'next-auth/react'
import { ImExit } from 'react-icons/im'
import { Button, H1 } from '@blueprintjs/core';
import { useState } from 'react';

const Header = () => {
    const { data: session } = useSession()
    const [ show, setShow ] = useState( false );

    const handleShow = () => {
        setShow( !show )
    }

    const handleSignOut = () => {
        signOut( { redirect: true, callbackUrl: "/" } )
    }

    return (
        <div className='mb-[120px]'>
            { session?.user?.id && (
                <ul className={ `fixed end-2 w-[120px] flex flex-col rounded-b-2xl py-3 px-6 bg-gradient-to-tr from-b1 to-slate-400 transition-all ease-in-out duration-[280ms] z-40 right-4 ${ show ? 'top-[120px]' : 'top-0' }` }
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
            <header className='pb-[4px] bg-gradient-to-br from-b1 to-slate-400 fixed top-0 z-50'>

                <ul className="p-4 w-full flex gap-8 list-none items-center z-20">
                    <li className="content-center items-center w-[80px] grow-0">
                        <Link href="/" className='w-[80px]'>
                            <Image
                                src={ Om }
                                width={ 80 }
                                height={ 80 }
                                alt="logo"
                                className='rounded-md shrink-0'
                                priority
                            />
                        </Link>
                    </li>

                    <li className='hidden sm:inline-block w-fit whitespace-nowrap grow text-center content-center'>
                        <H1 className='text-a1'>Agendamento Yoga</H1>
                        <small className='text-a1 font-bold'>Casa de Elo / Yoga Mudras</small>
                    </li>

                    <li className="flex gap-8 items-center ml-auto mr-6">
                        { session?.user?.id && <>
                            <Image
                                src={ session?.user?.imageId ? `${ process.env.NEXT_PUBLIC_API_URL }/images/${ session?.user?.imageId }` : DefaultUserImage }
                                width={ 80 }
                                height={ 80 }
                                alt={ session?.user?.name || 'Imagem do usuário' }
                                className='w-[80px] h-[80px] max-h-[80px] max-w-[80px] object-cover rounded-full drop-shadow-[2px_3px_0_rgb(255_165_0)] hover:cursor-pointer'
                                priority
                                onClick={ handleShow }
                            />
                        </> }
                    </li>
                </ul>


                <div className='h-[4px] bg-a2 w-screen' />
            </header>
        </div>
    )
}

export default Header
