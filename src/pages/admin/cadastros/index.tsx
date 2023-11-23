import DefaultUserImage from '@public/assets/images/default_profile.jpg'
import WithAuth from '@/(components)/WithAuth';
import axios from 'axios';
import Image from 'next/image';
import InputMask from 'react-input-mask';
import { useToaster } from '@/(context)/toasterctx';
import { useUser } from '@/(context)/userctx';
import { NewUserSchema } from '@/(schemas)/models.zod';
import { IFullUser } from '@/(types)/models'
import {
    Button,
    Card,
    Checkbox,
    Dialog,
    Elevation,
    Label,
    Section,
    SectionCard,
    FormGroup,
    InputGroup,
    RadioGroup,
    Radio,
    H3
} from '@blueprintjs/core'
import { ChangeEvent, FormEvent, useMemo, useState } from 'react'
import { ZodFormattedError } from 'zod';

import type { GetServerSideProps } from 'next'

export const getServerSideProps = ( async ( context ) => {
    const res = await fetch( `${ process.env.NEXT_PUBLIC_API_URL }/users` )
    const users = await res.json()
    return { props: { users } }
} ) satisfies GetServerSideProps<{ users: IFullUser[] }>

interface IError {
    name: string[];
    lastName?: string[];
    email: string[];
    whatsapp?: string[];
    password: string[];
    password_confirmation: string[];
}

const AdminProfileComponent = ( { users }: { users: IFullUser[] } ) => {
    const { user } = useUser()
    const { setToast } = useToaster()
    const [ usersList, setUsersList ] = useState( users );
    const [ errors, setErrors ] = useState<ZodFormattedError<IError, string>>()
    const [ userRole, setUserRole ] = useState( 'user' )
    const [ filteredUsers, setFilteredUsers ] = useState( users );
    const [ inputValue, setInputValue ] = useState( '' )
    const [ filterOptions, setFilterOptions ] = useState<{ isAdmin: boolean, isInstructor: boolean }>( { isAdmin: false, isInstructor: false } );
    const [ popupData, setPopupData ] = useState( { open: false, id: '', role: '' } )

    useMemo( () => {
        const filtered = usersList.filter( user => {
            if ( inputValue === '' ) {
                return user;
            }
            return (
                user.name.toLocaleLowerCase().includes( inputValue.toLowerCase() ) ||
                user?.lastName?.toLocaleLowerCase().includes( inputValue.toLowerCase() )
            )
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
    }, [ filterOptions, inputValue, usersList ] );

    const handleChangeRole = ( event: FormEvent<HTMLInputElement> ) => {
        const { value } = ( event as ChangeEvent<HTMLInputElement> ).target
        setUserRole( value );
    };

    const changeRole = ( id: string, role: 'user' | 'instructor1' | 'instructor2' | 'admin' ) => {
        axios.post(
            `${ process.env.NEXT_PUBLIC_API_URL }/roles/${ id }`,
            { role }
        )
            .then( ( { data } ) => setUsersList( usersList.map( user => user.id === id ? { ...user, role } : user ) ) )
            .catch( error => console.log( error ) )
    }

    const handleCreateUser = ( e: FormEvent<HTMLFormElement> ) => {
        e.preventDefault()
        const formData = new FormData( e.target as HTMLFormElement )
        const data = Object.fromEntries( formData )

        // TODO: validar dados, setar erros

        const validation = NewUserSchema.safeParse( data )
        if ( validation.success ) {
            setErrors( undefined )
            axios.post(
                `${ process.env.NEXT_PUBLIC_API_URL }/users`, data )
                .then( ( { data, status } ) => {
                    console.log( status )
                    console.log( data )
                    users = [ ...users, data ] as IFullUser[]
                    setToast( {
                        message: 'Usuário criado com sucesso',
                        intent: 'success',
                        icon: 'tick'
                    } )
                } )
        } else {
            console.log( validation.error )
            setErrors( validation?.error?.format() )
        }
    }

    return (
        <>
            <h1>Gerenciamento de Cadastros</h1>
            <p>Olá, { user.name }</p>

            <Section title="Inserir Novo Usuário" className='mb-4'>
                <SectionCard padded={ true } className='w-full' aria-orientation='horizontal'>
                    <form onSubmit={ handleCreateUser }>
                        <FormGroup label="Nome" labelFor="name" inline>
                            <InputGroup id="name" name='name' placeholder="Nome" />
                            { errors?.name?._errors?.map( error => (
                                <p key={ error } className='text-right text-sm text-red-700 p-0'>{ error }</p>
                            ) ) }
                        </FormGroup>
                        <FormGroup label="Sobrenome" labelFor="lastname" inline>
                            <InputGroup id="lastname" name='lastName' placeholder="Sobrenome" />
                            { errors?.lastName?._errors?.map( error => (
                                <p key={ error } className='text-right text-sm text-red-700 p-0'>{ error }</p>
                            ) ) }
                        </FormGroup>
                        <FormGroup label="Email" labelFor="email" inline>
                            <InputGroup id="email" name='email' placeholder="exemplo@email.com" />
                        </FormGroup>
                        { errors?.email?._errors?.map( error => (
                            <p key={ error } className='text-right text-sm text-red-700 p-0'>{ error }</p>
                        ) ) }
                        <FormGroup label="WhatsApp" labelFor="whatsapp" inline>
                            <InputMask type='tel' mask="(99) 99999-9999" id="whatsapp" name='whatsapp' placeholder="(41) 9xxxx-xxxx" />
                            { errors?.whatsapp?._errors?.map( error => (
                                <p key={ error } className='text-right text-sm text-red-700 p-0'>{ error }</p>
                            ) ) }
                        </FormGroup>
                        <FormGroup label="Senha" labelFor="password" inline>
                            <InputGroup id="password" name='password' placeholder="Aa12!@" />
                            { errors?.password?._errors?.map( error => (
                                <p key={ error } className='text-right text-sm text-red-700 p-0'>{ error }</p>
                            ) ) }
                        </FormGroup>
                        <FormGroup label="Confirmar senha" labelFor="password_confirmation" inline>
                            <InputGroup id="password_confirmation" name='password_confirmation' placeholder="Aa12!@" />
                            { errors?.password_confirmation?._errors?.map( error => (
                                <p key={ error } className='text-right text-sm text-red-700 p-0'>{ error }</p>
                            ) ) }
                        </FormGroup>
                        <RadioGroup
                            label="Perfil"
                            name='role'
                            inline
                            selectedValue={ userRole }
                            onChange={ handleChangeRole }
                        >
                            <Radio label="Usuário" value="user" />
                            <Radio label="Instrutor 1" value="instructor1" />
                            <Radio label="Instrutor 2" value="instructor2" />
                            <Radio label="Admin" value="admin" />
                        </RadioGroup>
                        <Button type='submit' intent='primary' className='ml-[auto]' text="Inserir Novo Usuário" />
                    </form>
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
                                <H3>{ name } { lastName }</H3>
                                <div className="text-gray-500">{ email }</div>
                                <div className="text-gray-500">{ whatsapp }</div>
                                <div>Perfil: <span className="text-gray-500">{ role }</span></div>
                            </div>
                            <div className='grid place-content-center'>
                                <Button intent='primary' className='btn' onClick={ () => setPopupData( { open: true, id, role } ) }>Mudar perfil</Button>
                            </div>
                            <div className='grid place-content-center'>
                                <Image alt='profile image' src={ imageId ? `${ process.env.NEXT_PUBLIC_API_URL }/images/${ imageId }` : DefaultUserImage} width={ 120 } height={ 120 } className='max-w-[120px] max-h-[120px] aspect-auto object-cover' />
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
        </>
    )
}

const AdminProfile = ( { users }: { users: IFullUser[] } ) => (
    <WithAuth role='admin'>
        <AdminProfileComponent users={ users } />
    </WithAuth>
)

export default AdminProfile
