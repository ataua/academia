import { Button, Drawer, H3 } from "@blueprintjs/core"
import { useSession, signOut } from "next-auth/react"
import Link from "next/link"
import { FaCalendarDay, FaCircleUser, FaHouseCircleCheck, FaDatabase, FaCalendarPlus } from "react-icons/fa6"
import { ImExit } from "react-icons/im"
import { MdOutlineSelfImprovement } from "react-icons/md"
import { useRouter } from 'next/router'
import { useState } from "react"
import { GiHamburgerMenu } from "react-icons/gi"
import { IoCloseSharp } from "react-icons/io5"

const MenuContent = ( { onClick }: { onClick: () => void } ) => {
    const { data: session } = useSession()
    const { pathname } = useRouter()

    const handleSignOut = () => {
        signOut( { redirect: true, callbackUrl: "/" } )
        onClick()
    }

    return (
        <ul className='w-[260px] flex flex-col py-3 text-white px-2 gap-4'>
            <li className='w-100 text-center'>
                <H3 className='!text-b1'>Cadastro</H3>
            </li>
            <li className='w-100 text-center'>
                <Link href='/cadastro'>
                    <Button
                        type='button'
                        intent='primary'
                        fill large
                        icon={ <FaCircleUser /> }
                        className={ `btn w-full ${ pathname === '/cadastro' && 'currentpath' }` }
                        text='Meu Cadastro'
                        onClick={ onClick }
                    />
                </Link>
            </li>

            { ( session?.user?.isAdmin || session?.user?.role.startsWith( 'instructor' ) ) && (
                <li>
                    <Link href='/admin/cadastros'>
                        <Button
                            type='button'
                            intent='primary'
                            fill large
                            icon={ <FaCircleUser /> }
                            className={ `btn w-full ${ pathname === '/admin/cadastros' && 'currentpath' }` }
                            text='Alunos'
                            onClick={ onClick }
                        />
                    </Link>
                </li>
            ) }

            { session?.user?.isAdmin && (
                <>
                    <li className='w-100 text-center'>
                        <H3 className='!text-b1'>Admin</H3>
                    </li>

                    <li>
                        <Link href='/admin/db'>
                            <Button
                                type='button'
                                intent='primary'
                                fill large
                                icon={ <FaDatabase /> }
                                className={ `btn w-full ${ pathname === '/admin/db' && 'currentpath' }` }
                                text='Banco de dados'
                                onClick={ onClick }
                            />

                        </Link>
                    </li>

                    <li>
                        <Link href='/admin/cadastros'>
                            <Button
                                type='button'
                                intent='primary'
                                fill large
                                icon={ <FaCircleUser /> }
                                className={ `btn w-full ${ pathname === '/admin/cadastros' && 'currentpath' }` }
                                text='Usuários'
                                onClick={ onClick }
                            />

                        </Link>
                    </li>

                    <li>
                        <Link href='/admin/estudios'>
                            <Button
                                type='button'
                                intent='primary'
                                fill large
                                icon={ <FaHouseCircleCheck /> }
                                className={ `btn w-full ${ pathname === '/admin/estudios' && 'currentpath' }` }
                                text='Estúdios'
                                onClick={ onClick }
                            />
                        </Link>
                    </li>

                    <li>
                        <Link href='/admin/salas'>
                            <Button
                                type='button'
                                intent='primary'
                                fill large
                                icon={ <FaCalendarPlus /> }
                                className={ `btn w-full ${ pathname === '/admin/salas' && 'currentpath' }` }
                                text='Reservas'
                                onClick={ onClick }
                            />
                        </Link>
                    </li>

                    {/* <li>
                        <Link href='/admin/eventos'>
                            <Button
                                type='button'
                                intent='primary'
                                fill large
                                icon={ <FaCalendarCheck /> }
                                className={ `btn w-full ${ pathname === '/admin/eventos' && 'currentpath' }` }
                                text='Eventos'
                                onClick={ onClick }
                            />
                        </Link>
                    </li> */}
                </>
            ) }

            { session?.user?.role.startsWith( 'instructor' ) && (
                <>
                    <li className='w-100 text-center'>
                        <H3 className='!text-b1'>Professor</H3>
                    </li>

                    <li>
                        <Link href='/professor/agenda'>
                            <Button
                                type='button'
                                intent='primary'
                                fill large
                                icon={ <FaCalendarDay /> }
                                className={ `btn w-full ${ pathname === '/professor/agenda' && 'currentpath' }` }
                                text='Agenda'
                                onClick={ onClick }
                            />
                        </Link>
                    </li>

                    <li>
                        <Link href='/professor/aulas'>
                            <Button
                                type='button'
                                intent='primary'
                                fill large
                                icon={ <MdOutlineSelfImprovement size={ 24 } /> }
                                className={ `btn w-full ${ pathname === '/professor/aulas' && 'currentpath' }` }
                                text='Cadastrar Aulas'
                                onClick={ onClick }
                            />

                        </Link>
                    </li>

                    {/* <li>
                        <Link href='/professor/reserva-sala'>
                            <Button
                                type='button'
                                intent='primary'
                                fill large
                                icon={ <FaCalendarPlus /> }
                                className={ `btn w-full ${ pathname === '/professor/reserva-sala' && 'currentpath' }` }
                                text='Reservar Sala'
                                onClick={ onClick }
                            />
                        </Link>
                    </li> */}

                    {/* <li>
                        <Link href='/professor/eventos'>
                            <Button
                                type='button'
                                intent='primary'
                                fill large
                                icon={ <FaCalendarPlus /> }
                                className={ `btn w-full ${ pathname === '/professor/eventos' && 'currentpath' }` }
                                text='Cadastrar Eventos'
                                onClick={ onClick }
                            />
                        </Link>
                    </li> */}

                </>
            ) }


            <>
                <li className='w-100 text-center'>
                    <H3 className='!text-b1'>Aluno</H3>
                </li>

                {/* <li className='w-100 text-center'>
                    <Link href='/aluno/agenda'>
                        <Button
                            type='button'
                            intent='primary'
                            fill large
                            icon={ <FaCalendarDay /> }
                            className={ `btn w-full ${ pathname === '/aluno/agenda' && 'currentpath' }` }
                            text='Agenda'
                                    onClick={onClick}
                        />
                    </Link>
                </li> */}

                <li className='w-100 text-center'>
                    <Link href='/aluno/aulas'>
                        <Button
                            type='button'
                            intent='primary'
                            fill large
                            icon={ <MdOutlineSelfImprovement size={ 24 } /> }
                            className={ `btn w-full ${ pathname === '/aluno/aulas' && 'currentpath' }` }
                            text='Agendar Aulas'
                            onClick={ onClick }
                        />
                    </Link>
                </li>

                {/* <li className='w-100 text-center'>
                    <Link href='/aluno/eventos'>
                        <Button
                            type='button'
                            intent='primary'
                            fill large
                            icon={ <FaCalendarPlus /> }
                            className={ `btn w-full ${ pathname === '/aluno/eventos' && 'currentpath' }` }
                            text='Agendar Eventos'
                            onClick={ onClick }
                        />
                    </Link>
                </li> */}
            </>

            <hr className='w-full my-4' />

            {/* <li className='w-100 text-center'>
        <Link href='/recursos' >
            <Button
                icon={ <GrResources /> }
                type='button'
                fill large
                intent='primary'
                className={ `btn w-full ${ pathname === '/recursos' && 'currentpath' }` }
                text='Recursos'
                                onClick={onClick}
            />
        </Link>
    </li> */}

            <li>
                <Button
                    onClick={ handleSignOut }
                    icon={ <ImExit /> }
                    type='button'
                    fill large
                    intent='danger'
                    className='btn'
                    text='Sair'
                />
            </li>
        </ul>
    )
}

const Menu = () => {
    const [ isOpen, setIsOpen ] = useState( false )
    const onClick = () => {
        setIsOpen( curr => !curr )
    }

    return (
        <>
            <div
                className={ `fixed md:hidden cursor-pointer left-0 top-3 rounded-md bg-a1 p-3 m-2 text-white z-10 drop-shadow-md` }
                onClick={ onClick }
            >
                <GiHamburgerMenu size={ 36 } />
            </div>
            <nav
                className='hidden md:block py-4 !bg-a1 overflow-y-auto !z-20 fixed top-[124px] left-0 bottom-0'
            >
                <MenuContent onClick={ () => { } } />
            </nav>
            <Drawer
                isOpen={ isOpen }
                usePortal={ true }
                hasBackdrop={ true }
                onClose={ () => setIsOpen( false ) }
                position='left'
                size={ 'fit-content' }
                className='md:hidden !bg-a1 overflow-y-auto !z-20 fixed left-0 bottom-0 h-100vh'
            >
                <div
                    className={ `left-0 top-[124px] cursor-pointer ml-auto p-3 text-white` }
                    onClick={ onClick }
                >
                    <IoCloseSharp size={ 52 } />
                </div>
                <nav>
                    <MenuContent onClick={ onClick } />
                </nav>
            </Drawer>
        </>
    )
}

export default Menu
