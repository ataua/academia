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
import { GrResources } from "react-icons/gr";

const Header = () => {
    const { data: session } = useSession()
    const [ showDrawer, setShowDrawer ] = useState( false );

    const handleSignOut = () => {
        signOut( { redirect: true, callbackUrl: "/" } )
    }

    return <>
        {
            session?.user?.id && <Drawer
                className='py-4 bg-a1 overflow-y-scroll !z-50'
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
                <Button
                    onClick={ () => setShowDrawer( !showDrawer ) }
                    icon={ <MdCancel size={ 28 } className='rounded-full bg-white text-red-600 hover:bg-red-600 hover:text-white' /> }
                    type='button'
                    intent='none'
                    className='rounded-full absolute top-2 right-2 !p-0 !bg-transparent'
                />
                <ul className='flex flex-col py-3 px-6 text-white p-4 gap-4'>
                    <li className='w-100 text-center'>
                        <Link href='/usuario/cadastro'>
                            <Button
                                onClick={ () => setShowDrawer( !showDrawer ) }
                                type='button'
                                intent='primary'
                                fill large
                                icon={ <FaCircleUser /> }
                                className='btn w-full'
                            >Meu Cadastro</Button>
                        </Link>
                    </li>
                    { session?.user?.role === 'admin' && (
                        <>
                            <li className='w-100 text-center'>
                                <H3 className='!text-b1'>Admin</H3>
                            </li>

                            <li>
                                <Link href='/admin/cadastros'>
                                    <Button
                                        onClick={ () => setShowDrawer( !showDrawer ) }
                                        type='button'
                                        intent='primary'
                                        fill large
                                        icon={ <FaCircleUser /> }
                                        className='btn w-full'
                                    >Gerir cadastros</Button>
                                </Link>
                            </li>

                            <li>
                                <Link href='/admin/estudios'>
                                    <Button
                                        onClick={ () => setShowDrawer( !showDrawer ) }
                                        type='button'
                                        intent='primary'
                                        fill large
                                        icon={ <FaHouseCircleCheck /> }
                                        className='btn w-full'
                                    >Gerir estúdios</Button>
                                </Link>
                            </li>

                            <li>
                                <Link href='/admin/eventos'>
                                    <Button
                                        onClick={ () => setShowDrawer( !showDrawer ) }
                                        type='button'
                                        intent='primary'
                                        fill large
                                        icon={ <FaCalendarCheck /> }
                                        className='btn w-full'
                                    >Gerir eventos</Button>
                                </Link>
                            </li>
                        </>
                    ) }

                    { ( session?.user?.role === 'admin' || session?.user?.role.startsWith( 'instructor' ) ) && (
                        <>
                            <li className='w-100 text-center'>
                                <H3 className='!text-b1'>Instrutor</H3>
                            </li>
                            <li>
                                <Link href='/instrutor/agenda'>
                                    <Button
                                        onClick={ () => setShowDrawer( !showDrawer ) }
                                        type='button'
                                        intent='primary'
                                        fill large
                                        icon={ <FaCalendarDay /> }
                                        className='btn w-full'
                                    >Verificar agenda</Button>
                                </Link></li>
                            <li>
                                <Link href='/instrutor/aulas'>
                                    <Button
                                        onClick={ () => setShowDrawer( !showDrawer ) }
                                        type='button'
                                        intent='primary'
                                        fill large
                                        icon={ <MdOutlineSelfImprovement size={ 24 } /> }
                                        className='btn w-full'
                                        text='Programação de aulas'
                                    />

                                </Link></li>
                            <li>
                                <Link href='/instrutor/eventos'>
                                    <Button
                                        onClick={ () => setShowDrawer( !showDrawer ) }
                                        type='button'
                                        intent='primary'
                                        fill large
                                        icon={ <FaCalendarPlus /> }
                                        className='btn w-full'
                                    >Programação de eventos</Button>
                                </Link></li>
                        </>
                    ) }

                    <li className='w-100 text-center'>
                        <H3 className='!text-b1'>Aluno</H3>
                    </li>
                    <li className='w-100 text-center'>
                        <Link href='/usuario/agenda'>
                            <Button
                                onClick={ () => setShowDrawer( !showDrawer ) }
                                type='button'
                                intent='primary'
                                fill large
                                icon={ <FaCalendarDay /> }
                                className='btn w-full'
                            >Agenda</Button>
                        </Link>
                    </li>
                    <li className='w-100 text-center'>
                        <Link href='/usuario/aulas'>
                            <Button
                                onClick={ () => setShowDrawer( !showDrawer ) }
                                type='button'
                                intent='primary'
                                fill large
                                icon={ <MdOutlineSelfImprovement size={ 24 } /> }
                                className='btn w-full'
                            >Aulas</Button>
                        </Link>
                    </li>
                    <li className='w-100 text-center'>
                        <Link href='/usuario/eventos'>
                            <Button
                                onClick={ () => setShowDrawer( !showDrawer ) }
                                type='button'
                                intent='primary'
                                fill large
                                icon={ <FaCalendarPlus /> }
                                className='btn w-full'
                            >Eventos</Button>
                        </Link>
                    </li>
                    <hr className='w-full' />
                    <li className='w-100 text-center'>
                        <Link href='/recursos' >
                            <Button
                                onClick={ () => setShowDrawer( !showDrawer ) }
                                icon={ <GrResources /> }
                                type='button'
                                fill large
                                intent='primary'
                                className='btn w-full text-center'
                            >Recursos</Button>
                        </Link>
                    </li>
                    <li>
                        <Button
                            onClick={ handleSignOut }
                            icon={ <ImExit /> }
                            type='button'
                            fill large
                            intent='danger'
                            className='btn'
                        >Sair</Button>
                    </li>
                </ul>
            </Drawer>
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
