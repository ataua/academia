import { Button, H3 } from "@blueprintjs/core"
import { useSession, signOut } from "next-auth/react"
import Link from "next/link"
import { FaCalendarCheck, FaCalendarDay, FaCalendarPlus, FaCircleUser, FaHouseCircleCheck } from "react-icons/fa6"
import { ImExit } from "react-icons/im"
import { MdOutlineSelfImprovement } from "react-icons/md"
import { useRouter } from 'next/router';

const Menu = () => {
    const { data: session } = useSession()
    const { pathname } = useRouter()

    const handleSignOut = () => {
        signOut( { redirect: true, callbackUrl: "/" } )
    }

    return (
        <nav
            className='w-[260px] py-4 !bg-a1 overflow-y-auto !z-20 fixed top-[124px] left-0 bottom-0'
        >
            <ul className='flex flex-col py-3 text-white px-2 gap-4'>

                <li className='w-100 text-center'>
                    <Link href='/cadastro'>
                        <Button
                            type='button'
                            intent='primary'
                            fill large
                            icon={ <FaCircleUser /> }
                            className={ `btn w-full ${ pathname === '/cadastro' && 'currentpath' }` }
                            text='Cadastro'
                        />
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
                                    type='button'
                                    intent='primary'
                                    fill large
                                    icon={ <FaCircleUser /> }
                                    className={ `btn w-full ${ pathname === '/admin/cadastros' && 'currentpath' }` }
                                    text='Usuários'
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
                                />
                            </Link>
                        </li>

                        <li>
                            <Link href='/admin/eventos'>
                                <Button
                                    type='button'
                                    intent='primary'
                                    fill large
                                    icon={ <FaCalendarCheck /> }
                                    className={ `btn w-full ${ pathname === '/admin/eventos' && 'currentpath' }` }
                                    text='Eventos'
                                />
                            </Link>
                        </li>
                    </>
                ) }

                { session?.user?.role.startsWith( 'instructor' ) && (
                    <>
                        <li className='w-100 text-center'>
                            <H3 className='!text-b1'>Instrutor</H3>
                        </li>

                        <li>
                            <Link href='/instrutor/agenda'>
                                <Button
                                    type='button'
                                    intent='primary'
                                    fill large
                                    icon={ <FaCalendarDay /> }
                                    className={ `btn w-full ${ pathname === '/instrutor/agenda' && 'currentpath' }` }
                                    text='Agenda'
                                />
                            </Link>
                        </li>

                        <li>
                            <Link href='/instrutor/aulas'>
                                <Button
                                    type='button'
                                    intent='primary'
                                    fill large
                                    icon={ <MdOutlineSelfImprovement size={ 24 } /> }
                                    className={ `btn w-full ${ pathname === '/instrutor/aulas' && 'currentpath' }` }
                                    text='Cadastrar Aulas'
                                />

                            </Link>
                        </li>

                        <li>
                            <Link href='/instrutor/eventos'>
                                <Button
                                    type='button'
                                    intent='primary'
                                    fill large
                                    icon={ <FaCalendarPlus /> }
                                    className={ `btn w-full ${ pathname === '/instrutor/eventos' && 'currentpath' }` }
                                    text='Cadastrar Eventos'
                                />
                            </Link>
                        </li>

                    </>
                ) }


                { session?.user?.role === 'user' && (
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
                                />
                            </Link>
                        </li>

                        <li className='w-100 text-center'>
                            <Link href='/aluno/eventos'>
                                <Button
                                    type='button'
                                    intent='primary'
                                    fill large
                                    icon={ <FaCalendarPlus /> }
                                    className={ `btn w-full ${ pathname === '/aluno/eventos' && 'currentpath' }` }
                                    text='Agendar Eventos'
                                />
                            </Link>
                        </li>
                    </>
                ) }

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
        </nav>
    )
}

export default Menu
