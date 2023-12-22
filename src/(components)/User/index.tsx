import { IUser } from "@/(types)/models"
import { Card, CardList, H1, Menu, MenuItem, Section, SectionCard } from "@blueprintjs/core"
import Link from "next/link"
import { PiStudentFill } from 'react-icons/pi'
import { RiAdminFill } from 'react-icons/ri'
import { MdOutlineSelfImprovement } from 'react-icons/md'
import { FaCalendarDay, FaCalendarPlus, FaCalendarCheck, FaCircleUser, FaHouseUser, FaHouseCircleCheck, FaUserGear } from 'react-icons/fa6'

const User = ( { user = { name: '', email: '', role: 'gest' } as IUser } ) => {

    return <>
        <H1>Olá, { user.name.charAt( 0 ).toUpperCase() + user.name.slice( 1 ) }.</H1>
        <p>Escolha uma opção abaixo:</p>

        { user.role === 'admin' && (
            <Section title='Menu Admin' icon={ <RiAdminFill size={ 25 } /> } collapsible className='rounded-md'>
                <SectionCard padded className='bg-cyan-100'>
                    <CardList className='gap-2'>
                        <Link href='/admin/cadastros'>
                            <Card
                                className='flex items-center gap-2 justify-center'
                            ><FaCircleUser size={ 25 } />Gerir cadastros</Card>
                        </Link>
                        <Link href='/admin/estudios'>
                            <Card
                                className='flex items-center gap-2 justify-center'
                            ><FaHouseCircleCheck size={ 25 } />Gerir estúdios</Card>
                        </Link>
                        <Link href='/admin/eventos'>
                            <Card
                                className='flex items-center gap-2 justify-center'
                            ><FaCalendarCheck size={ 25 } />Gerir eventos</Card>
                        </Link>
                    </CardList>
                </SectionCard>
            </Section>
        ) }

        { ( user?.role?.startsWith( 'instructor' ) || user?.role === 'admin' ) && (
            <Section title='Menu Instrutor' icon={ <FaHouseUser size={ 25 } /> } collapsible className='bg-cyan-200 mt-4 rounded-md'>
                <SectionCard padded className='bg-cyan-100'>
                    <CardList>
                        <Link href='/instrutor/agenda'>
                            <Card
                                className='flex items-center gap-2 justify-center'
                            ><FaCalendarDay size={ 25 } />Verificar agenda</Card>
                        </Link>
                        <Link href='/instrutor/aulas'>
                            <Card
                                className='flex items-center gap-2 justify-center'
                            ><MdOutlineSelfImprovement size={ 27 } />Programação de aulas</Card>
                        </Link>
                        <Link href='/instrutor/eventos'>
                            <Card
                                className='flex items-center gap-2 justify-center'
                            ><FaCalendarPlus size={ 25 } />Programação de eventos</Card>
                        </Link>
                    </CardList>
                </SectionCard>
            </Section>
        ) }

        <Section title='Menu Aluno' icon={ <PiStudentFill size={ 25 } /> } collapsible className='bg-cyan-200 mt-4 rounded-md'>
            <SectionCard padded className='bg-cyan-100'>
                <CardList>
                    <Link href='/usuario/agenda'>
                        <Card
                            className='flex items-center gap-2 justify-center'
                        ><FaCalendarDay size={ 25 } />Minha agenda</Card>
                    </Link>
                    <Link href='/usuario/aulas'>
                        <Card
                            className='flex items-center gap-2 justify-center'
                        ><MdOutlineSelfImprovement size={ 27 } />Agendar aulas</Card>
                    </Link>
                    <Link href='/usuario/eventos'>
                        <Card
                            className='flex items-center gap-2 justify-center'
                        ><FaCalendarPlus size={ 25 } />Agendar eventos</Card>
                    </Link>
                </CardList>
            </SectionCard>
        </Section >

        <Section title='Menu Usuário' icon={ <FaUserGear size={ 25 } /> } collapsible className='bg-cyan-200 mt-4'>
            <SectionCard padded className='bg-cyan-100'>
                <CardList>
                    <Link href='/usuario/cadastro'>
                        <Card
                            className='flex items-center gap-2 justify-center'
                        ><FaCircleUser size={ 25 } />Alterar cadastro</Card>
                    </Link>
                </CardList>
            </SectionCard>
        </Section >
    </>
}
export default User
