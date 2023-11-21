import WithAuth from '@/(components)/WithAuth';
import { useUser } from '@/(context)/userctx';
import { IFullUser, IUser } from '@/(types)/models'
import {
    Button,
    Card,
    Checkbox,
    Dialog,
    Elevation,
    Label,
    Section,
    SectionCard,
} from '@blueprintjs/core'
import axios from 'axios';
import type { GetServerSideProps } from 'next'
import Image from 'next/image';
import { useMemo, useState } from 'react'

export const getServerSideProps = ( async ( context ) => {
    const res = await fetch( `${ process.env.NEXT_PUBLIC_API_URL }/users` )
    const users = await res.json()
    return { props: { users } }
} ) satisfies GetServerSideProps<{ users: IFullUser[] }>


const AdminProfile = ( { users }: { users: IFullUser[] } ) => {
    const { user } = useUser()
    const [ filteredUsers, setFilteredUsers ] = useState( users );
    const [ inputValue, setInputValue ] = useState( '' )
    const [ filterOptions, setFilterOptions ] = useState<{ isAdmin: boolean, isInstructor: boolean }>( { isAdmin: false, isInstructor: false } );
    const [ popupData, setPopupData ] = useState( { open: false, id: '', role: '' } )

    useMemo( () => {
        const filtered = users.filter( user => {
            if ( inputValue === '' ) {
                return user;
            }
            return user.name.toLocaleLowerCase().includes( inputValue.toLowerCase() )
        } )
            .filter( user => {
                if ( filterOptions.isAdmin ) {
                    return user.role === 'admin'
                }
                return user
            } )
            .filter( user => {
                if ( filterOptions.isInstructor ) {
                    return user.role.startsWith( 'instructor' )
                }
                return user
            } )
        setFilteredUsers( filtered );
    }, [ users, filterOptions, inputValue ] );

    const changeRole = ( id: string, role: 'user' | 'instructor1' | 'instructor2' | 'admin' ) => {
        axios.post(
            `${ process.env.NEXT_PUBLIC_API_URL }/roles/${ id }`,
            { role }
        )
            .then( ( { data } ) => {
                console.log( data )
                users = users.map( user => {
                    if ( user.id === id ) {
                        return { ...user, role }
                    }
                } ) as IFullUser[]
            } )
    }

    return (
        <WithAuth role='admin'>
            <h1>Gerenciamento de Cadastros</h1>
            <p>Olá, { user.name }</p>

            <Section title="Inserir Novo Usuário" className='mb-4'>

                <SectionCard padded={ true } className='w-full' aria-orientation='horizontal'>
                    <Card>Nome</Card>
                    <Card><Button className='ml-[auto]' text="Inserir Novo Usuário" /></Card>

                </SectionCard>
            </Section>

            <Section title="Filtros" className='mb-4'>
                <div className='flex flex-row gap-2 p-2 rounded-md w-full items-center'>
                    <Label htmlFor='name' className='min-w-[280px] w-full'>
                        <span>Nome</span>
                        <input name='name' type="text" placeholder="Nome" value={ inputValue } onChange={ e => setInputValue( e.target.value ) } />
                    </Label>
                    <Checkbox
                        checked={ filterOptions.isAdmin }
                        onChange={ () => setFilterOptions( { ...filterOptions, isAdmin: !filterOptions.isAdmin } ) }
                        label="Admin"
                        alignIndicator='center'
                        className='px-2'
                    />
                    <Checkbox
                        checked={ filterOptions.isInstructor }
                        onChange={ () => setFilterOptions( { ...filterOptions, isInstructor: !filterOptions.isInstructor } ) }
                        label="Instrutor"
                        alignIndicator='center'
                        className='px-2'
                    />
                </div>
            </Section>

            <Section title="Usuários" className='mb-4'>
                <SectionCard padded={ true } className='w-full' aria-orientation='horizontal'>
                    { filteredUsers.map( ( { id, name, lastName, email, whatsapp, role, imageId } ) => (
                        <Card key={ id } elevation={ Elevation.TWO } className="mb-4 flex flex-row justify-between">
                            <div className="flex flex-col">
                                <div className="text-lg font-bold">
                                    { name } { lastName }
                                </div>
                                <div className="text-gray-500">{ email }</div>
                                <div className="text-gray-500">{ whatsapp }</div>
                                <div>Perfil: <span className="text-gray-500">{ role }</span></div>
                            </div>
                            <div className='grid place-content-center'>
                                <Button intent='primary' className='btn' onClick={ () => setPopupData( { open: true, id, role } ) }>Mudar perfil</Button>
                            </div>
                            <div className='grid place-content-center'>
                                <Image alt='profile image' src={ `${ process.env.NEXT_PUBLIC_API_URL }/images/${ imageId }` } width={ 120 } height={ 120 } className='max-w-[120px] max-h-[120px] aspect-auto object-cover' />
                            </div>
                        </Card>
                    ) ) }
                </SectionCard>
            </Section>

            < Dialog title="Mudar Perfil" onClose={ () => setPopupData( { open: false, id: "", role: "" } ) } isOpen={ popupData.open } >
                <div className='flex flex-row p-10 gap-5 justify-around'>
                    <Button intent='primary'
                        className='btn '
                        disabled={ popupData.role === "user" }
                        onClick={ () => changeRole( popupData.id, "user" ) }>
                        User
                    </Button>
                    <Button intent='primary'
                        className='btn '
                        disabled={ popupData.role === "instructor1" }
                        onClick={ () => changeRole( popupData.id, "instructor1" ) }>
                        Instrutor 1
                    </Button>
                    <Button intent='primary'
                        className='btn '
                        disabled={ popupData.role === "instructor2" }
                        onClick={ () => changeRole( popupData.id, "instructor2" ) }>
                        Instrutor 2
                    </Button>
                    <Button intent='primary'
                        className='btn '
                        disabled={ popupData.role === "admin" }
                        onClick={ () => changeRole( popupData.id, "admin" ) }>
                        Admin
                    </Button>
                </div>
            </Dialog >

        </WithAuth >
    )
}

export default AdminProfile
