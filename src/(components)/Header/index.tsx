import Image from 'next/image'
import DefaultUserImage from '@public/assets/images/default_profile.jpg'
import Om from '@public/assets/images/om.jpg'
import Link from 'next/link';
import { signOut, useSession } from 'next-auth/react'
import { ImExit } from 'react-icons/im'
import { Button, Drawer, H1, H3, Position } from '@blueprintjs/core';
import { useState } from 'react';
import { FaCalendarCheck, FaCalendarDay, FaCalendarPlus, FaCircleUser, FaHouseCircleCheck } from 'react-icons/fa6';
import { MdCancel, MdOutlineSelfImprovement } from 'react-icons/md';
import Menu from '../Menu';

const Header = ( { className }: { className?: string } ) => {
    const { data: session } = useSession()

    const handleSignOut = () => {
        signOut( { redirect: true, callbackUrl: "/" } )
    }

    return <>
        <header className={ className }>
            <ul className="p-4 w-full flex gap-8 list-none items-center">
                <li className="content-center items-center w-[80px] grow-0">
                    <Image
                        src={ Om }
                        width={ 80 }
                        height={ 80 }
                        alt="logo"
                        className={ `rounded-md shrink-0 ${ session?.user?.id && 'cursor-pointer' }` }
                        priority
                    />
                </li>

                <li className='hidden sm:inline-block w-fit whitespace-nowrap grow text-center content-center'>
                    <H1 className='text-a1'>Agendamento Yoga</H1>
                    <small className='text-a1 font-bold'>Casa de Elo / Yoga Mudras</small>
                </li>

                <li className="flex gap-8 items-center ml-auto mr-6">
                    { session?.user?.id &&
                        <Image
                            src={ session?.user?.imageId ? `${ process.env.NEXT_PUBLIC_API_URL }/images/${ session?.user?.imageId }` : DefaultUserImage }
                            width={ 80 }
                            height={ 80 }
                            alt={ session?.user?.name || 'Imagem do usuário' }
                            priority
                            className='w-[80px] h-[80px] max-h-[80px] max-w-[80px] object-cover rounded-full drop-shadow-[2px_3px_0_rgb(255_165_0)]'
                        />
                    }
                </li>
            </ul>


            <div className='h-[4px] bg-a2 w-screen' />
        </header>
    </>
}

export default Header
