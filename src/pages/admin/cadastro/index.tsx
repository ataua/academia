import WithAuth from '@/(components)/WithAuth';
import { useUser } from '@/(context)/userctx';
import { IUser } from '@/(types)/models'
import {
    Button,
    Card,
    CardList,
    Checkbox,
    Label,
    Section,
    SectionCard,
    SwitchCard
} from '@blueprintjs/core'
import type { GetServerSideProps } from 'next'
import { useMemo, useState } from 'react'

interface IFullUser extends IUser {
    // Não é opcional ao recuperar os dados da API
    id: string;
}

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
                    return user.role == 'instructor'
                }
                return user
            } )
        setFilteredUsers( filtered );
    }, [ users, filterOptions, inputValue ] );

    const updateUser = ( { id, field, value }: { id: string, field: string, value: any } ) => {

        // TODO: ao definir user como instructor, atualizar relação de instrutores na rota de instrutores. definir studio e room para o instrutor. Definir se é autorizado.

        fetch( `${ process.env.NEXT_PUBLIC_API_URL }/users/${ id }`, {
            method: 'PATCH',
            headers: { "Content-Type": "application/json; charset=UTF-8" },
            body: JSON.stringify( { [ field ]: value } )
        } )
            .then( res => res.json )
            .then( res => console.log( res ) )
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

            <Section title="Usuários">
                <SectionCard padded={ true } className='w-full' aria-orientation='horizontal'>
                    { filteredUsers.map( ( { id, name, lastName, email, whatsapp, role } ) => (
                        <CardList key={ id }>
                            <Card>{ name }{ ' ' }{ lastName }</Card>
                            <Card>{ email }</Card>
                            <Card>{ whatsapp }</Card>
                            <Card>{ role }</Card>
                        </CardList>
                    ) ) }
                </SectionCard>
            </Section>
        </WithAuth>
    )
}

export default AdminProfile
