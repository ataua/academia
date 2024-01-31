import { Button, H3 } from "@blueprintjs/core"
import { useSession, signOut } from "next-auth/react"
import Link from "next/link"
import { FaCalendarCheck, FaCalendarDay, FaCalendarPlus, FaCircleUser, FaHouseCircleCheck } from "react-icons/fa6"
import { ImExit } from "react-icons/im"
import { MdCancel, MdOutlineSelfImprovement } from "react-icons/md"

const Menu = ( { onClick }: { onClick: () => void } ) => {
    const { data: session } = useSession()

    const handleSignOut = () => {
        signOut( { redirect: true, callbackUrl: "/" } )
    }

    return (
        <>
            <Button
                onClick={ onClick }
                icon={ <MdCancel size={ 28 } className='rounded-full bg-white text-red-600 hover:bg-red-600 hover:text-white' /> }
                type='button'
                intent='none'
                className='rounded-full absolute top-2 right-2 !p-0 !bg-transparent'
            />
            <ul className='flex flex-col py-3 px-6 text-white p-4 gap-4'>
                <li className='w-100 text-center'>
                    <Link href='/cadastro'>
                        <Button
                            onClick={ onClick }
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
                                    onClick={ onClick }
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
                                    onClick={ onClick }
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
                                    onClick={ onClick }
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
                                    onClick={ onClick }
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
                                    onClick={ onClick }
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
                                    onClick={ onClick }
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
                    <Link href='/aluno/agenda'>
                        <Button
                            onClick={ onClick }
                            type='button'
                            intent='primary'
                            fill large
                            icon={ <FaCalendarDay /> }
                            className='btn w-full'
                        >Agenda</Button>
                    </Link>
                </li>
                <li className='w-100 text-center'>
                    <Link href='/aluno/aulas'>
                        <Button
                            onClick={ onClick }
                            type='button'
                            intent='primary'
                            fill large
                            icon={ <MdOutlineSelfImprovement size={ 24 } /> }
                            className='btn w-full'
                        >Aulas</Button>
                    </Link>
                </li>
                <li className='w-100 text-center'>
                    <Link href='/aluno/eventos'>
                        <Button
                            onClick={ onClick }
                            type='button'
                            intent='primary'
                            fill large
                            icon={ <FaCalendarPlus /> }
                            className='btn w-full'
                        >Eventos</Button>
                    </Link>
                </li>
                <hr className='w-full' />
                {/* <li className='w-100 text-center'>
            <Link href='/recursos' >
                <Button
                    onClick={ onClick }
                    icon={ <GrResources /> }
                    type='button'
                    fill large
                    intent='primary'
                    className='btn w-full text-center'
                >Recursos</Button>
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
                    >Sair</Button>
                </li>
            </ul>
        </>
    )
}

export default Menu
