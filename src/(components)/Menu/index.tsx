import { Button, H3 } from "@blueprintjs/core"
import { useSession, signOut } from "next-auth/react"
import Link from "next/link"
import { FaCalendarCheck, FaCalendarDay, FaCalendarPlus, FaCircleUser, FaHouseCircleCheck } from "react-icons/fa6"
import { ImExit } from "react-icons/im"
import { MdCancel, MdOutlineSelfImprovement } from "react-icons/md"

const Menu = ( { className }: { className?: string } ) => {
    const { data: session } = useSession()

    const handleSignOut = () => {
        signOut( { redirect: true, callbackUrl: "/" } )
    }

    return (
        session?.user?.id
            ?
            <nav className={ className }>
                <ul className='flex flex-col py-3 px-2 text-white p-4 gap-4 overflow-y-auto h-fit'>
                    <li className='w-100 text-center'>
                        <Link href='/cadastro'>
                            <Button
                                type='button'
                                intent='primary'
                                fill large
                                icon={ <FaCircleUser /> }
                                className='btn w-full'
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
                                        className='btn w-full'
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
                                        className='btn w-full'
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
                                        className='btn w-full'
                                        text='Eventos'
                                    />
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
                                        type='button'
                                        intent='primary'
                                        fill large
                                        icon={ <FaCalendarDay /> }
                                        className='btn w-full'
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
                                        className='btn w-full'
                                        text='Aulas'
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
                                        className='btn w-full'
                                        text='Eventos'
                                    />
                                </Link>
                            </li>
                        </>
                    ) }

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
                                className='btn w-full'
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
                                className='btn w-full'
                                text='Aulas'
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
                                className='btn w-full'
                                text='Eventos'
                            />
                        </Link>
                    </li>
                    <hr className='w-full' />
                    {/* <li className='w-100 text-center'>
            <Link href='/recursos' >
                <Button
                    icon={ <GrResources /> }
                    type='button'
                    fill large
                    intent='primary'
                    className='btn w-full text-center'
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
            : null
    )
}

export default Menu
