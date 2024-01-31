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

const Header = () => {
    const { data: session } = useSession()
    const [ showDrawer, setShowDrawer ] = useState( false );

    const handleSignOut = () => {
        signOut( { redirect: true, callbackUrl: "/" } )
    }

    return <>
        {
            session?.user?.id && (
                <Drawer
                    className='py-4 !bg-a1 overflow-y-scroll !z-50'
                    onClose={ () => setShowDrawer( !showDrawer ) }
                    autoFocus={ true }
                    canEscapeKeyClose={ true }
                    canOutsideClickClose={ true }
                    enforceFocus={ true }
                    hasBackdrop={ true }
                    position={ 'left' as Position }
                    size={ '360px' }
                    usePortal={ true }
                    isOpen={ showDrawer }
                >
                    <Menu onClick={ () => setShowDrawer( !showDrawer ) } />
                </Drawer >
            )
        }

        <div className='mb-[120px]'>
            <header className='pb-[4px] bg-gradient-to-br from-b1 to-slate-400 fixed top-0 z-10'>

                <ul className="p-4 w-full flex gap-8 list-none items-center">
                    <li className="content-center items-center w-[80px] grow-0">
                        <Image
                            src={ Om }
                            width={ 80 }
                            height={ 80 }
                            alt="logo"
                            className={ `rounded-md shrink-0 ${ session?.user?.id && 'cursor-pointer' }` }
                            priority
                            onClick={ () => setShowDrawer( !showDrawer ) }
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
        </div>
    </>
}

export default Header
