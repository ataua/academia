import DefaultUserImage from '@public/assets/images/default_profile.jpg'
import WithAuth from '@/(components)/WithAuth';
import Image from 'next/image';
import InputMask, { ReactInputMask } from 'react-input-mask';
import { useToaster } from '@/(context)/toasterctx';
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
    RadioGroup,
    Radio,
    H3,
    Divider,
    H1
} from '@blueprintjs/core'
import { ChangeEvent, FormEvent, useCallback, useMemo, useRef, useState } from 'react'
import { ZodFormattedError } from 'zod';
import type { GetServerSideProps } from 'next'
import api from '@/(lib)/axios';
import InputPassword from '@/(components)/InputPassword';

interface IError {
    name: string[];
    lastName?: string[];
    email: string[];
    whatsapp?: string[];
    password: string[];
    password_confirmation: string[];
}

export const getServerSideProps = ( async ( context ) => {
    const { data: users } = await api.server( context ).get( `/users` )
    return { props: { users } }
} ) satisfies GetServerSideProps<{ users: IFullUser[] }>

const AdminProfileComponent = ( { users }: { users: IFullUser[] } ) => {
    const { setToast } = useToaster()
    const [ usersList, setUsersList ] = useState( users );
    const [ errors, setErrors ] = useState<ZodFormattedError<IError, string>>()
    const [ userRole, setUserRole ] = useState( 'user' )
    const [ filteredUsers, setFilteredUsers ] = useState( usersList );
    const [ inputValue, setInputValue ] = useState( '' )
    const [ filterOptions, setFilterOptions ] = useState<{ isAdmin: boolean, isInstructor: boolean }>( { isAdmin: false, isInstructor: false } );
    const whatsappRef = useRef<HTMLInputElement>( null )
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

    const changeRole = useCallback( ( id: string, role: 'user' | 'instructor1' | 'instructor2' | 'admin' ) => {
        api.client.post(
            `/roles/${ id }`,
            { role },
        )
            .then( ( status ) => {
                if ( status.status === 200 ) {
                    setUsersList(
                        usersList.map( ( user ) => (
                            user.id === id ? { ...user, role } : user
                        ) )
                    )
                    setToast( {
                        message: 'Cargo alterado com sucesso',
                        intent: 'success',
                        icon: 'tick',
                        key: Date.now()
                    } )
                    setPopupData( { ...popupData, role } )
                } else {
                    setToast( {
                        message: 'Erro ao alterar perfil',
                        intent: 'danger',
                        icon: 'error',
                        key: Date.now()
                    } )
                }
            } )
            .catch( error => {
                setToast( {
                    message: 'Erro ao alterar perfil',
                    intent: 'danger',
                    icon: 'error',
                    key: Date.now()
                } )
                console.log( error )
            } )
    }, [ setToast, setUsersList, usersList, popupData, setPopupData ] )

    const handleChangeRole = ( event: FormEvent<HTMLInputElement> ) => {
        const { value } = ( event as ChangeEvent<HTMLInputElement> ).target
        setUserRole( value );
    };

    const handleCreateUser = useCallback( ( e: FormEvent<HTMLFormElement> ) => {
        e.preventDefault()
        const formData = new FormData( e.target as HTMLFormElement )
        const userData = Object.fromEntries( formData )
        const validation = NewUserSchema.safeParse( userData )
        if ( validation.success ) {
            setErrors( undefined )
            api.client.post( `/users`, userData )
                .then( ( { data, status } ) => {
                    if ( status === 201 || status === 200 ) {
                        ( e.target as HTMLFormElement ).reset()
                        if ( whatsappRef!.current ) {
                            whatsappRef.current.value = ''
                        }
                        setUsersList( [ ...usersList, data ] )
                        setToast( {
                            message: 'Usuário criado com sucesso',
                            intent: 'success',
                            icon: 'tick',
                            key: Date.now()
                        } )
                        setUserRole( 'user' )
                    }
                } )
                .catch( ( { response } ) => {
                    console.log( response.data )
                    setToast( {
                        message: `Erro ao criar o usuário: ${ response.data }`,
                        intent: 'danger',
                        icon: 'error',
                        key: Date.now()
                    } )
                    if ( response.status === 400 ) {
                        setErrors( { email: { _errors: [ 'Já existe um usuário com o e-mail informado' ] } } as ZodFormattedError<IError, string> )
                    }
                } )
        } else {
            setErrors( validation?.error?.format() )
            setToast( {
                message: `Verifique os dados digitados`,
                intent: 'warning',
                icon: 'error',
                key: Date.now()
            } )
        }
    }, [ setToast, setUsersList, usersList ] )

    const handleDeleteProfile = ( id: string ) => {
        api.client.delete( `/users/${ id }` )
            .then( ( { status } ) => {
                if ( status === 204 || status === 200 ) {
                    setUsersList( usersList.filter( ( user ) => user.id !== id ) )
                    setPopupData( { open: false, id: '', role: '' } )
                } else {
                    setToast( {
                        message: 'Erro ao deletar o usuário',
                        intent: 'danger',
                        icon: 'error',
                        key: Date.now()
                    } )
                }
            } )
            .catch( error => {
                setToast( {
                    message: 'Erro ao deletar o usuário',
                    intent: 'danger',
                    icon: 'error',
                    key: Date.now()
                } )
                console.log( error )
            } )
    }

    return (
        <>
            <H1>Gerenciamento de Cadastros</H1>

            <Section
                title="Inserir Novo Usuário"
                collapsible
                collapseProps={ { defaultIsOpen: false } }
                className='w-full mb-4 rounded-md'
            >
                <form onSubmit={ handleCreateUser }
                    className='flex flex-col p-4 m-4 gap-2 rounded-md border border-gray-300 bp5-elevation-2'
                >

                    <label
                        className='w-full flex flex-row gap-6'
                    >
                        <h5 className='min-w-[90px]'>Nome</h5>
                        <input id="name" name='name'
                            placeholder="Nome"
                            className='w-full'
                        />
                    </label>
                    { errors?.name?._errors?.map( error => (
                        <p key={ error } className='text-right text-sm text-red-700 p-0'>{ error }</p>
                    ) ) }

                    <label
                        className='w-full flex flex-row gap-6'
                    ><h5 className='min-w-[90px]'>Sobrenome</h5>
                        <input id="lastname" name='lastName'
                            placeholder="Sobrenome"
                            className='w-full'
                        />
                    </label>
                    { errors?.lastName?._errors?.map( error => (
                        <p key={ error } className='text-right text-sm text-red-700 p-0'>{ error }</p>
                    ) ) }

                    <label
                        className='w-full flex flex-row gap-6'
                    ><h5 className='min-w-[90px]'>Email</h5>
                        <input id="email" name='email'
                            placeholder="exemplo@email.com"
                            className='w-full'
                        />
                    </label>
                    { errors?.email?._errors?.map( error => (
                        <p key={ error } className='text-right text-sm text-red-700 p-0'>{ error }</p>
                    ) ) }

                    <label
                        className='w-full flex flex-row gap-6'
                    ><h5 className='min-w-[90px]'>WhatsApp</h5>
                        <InputMask
                            type='tel'
                            mask="(99) 99999-9999"
                            id="whatsapp"
                            name='whatsapp'
                            placeholder="(41) 9xxxx-xxxx"
                            inputRef={ whatsappRef }
                        />
                    </label>
                    { errors?.whatsapp?._errors?.map( error => (
                        <p key={ error } className='text-right text-sm text-red-700 p-0'>{ error }</p>
                    ) ) }

                    <label
                        className='w-full flex flex-row gap-6'
                    ><h5 className='min-w-[90px]'>Password</h5>
                        <InputPassword
                            name='password'
                            placeholder="Aa12!@"
                        />
                    </label>
                    { errors?.password?._errors?.map( error => (
                        <p key={ error } className='text-right text-sm text-red-700 p-0'>{ error }</p>
                    ) ) }

                    <label
                        className='w-full flex flex-row gap-6'
                    ><h5 className='min-w-[90px]'>Confirmar senha</h5>
                        <InputPassword
                            name='password_confirmation'
                            placeholder="Aa12!@"
                            className='w-full'
                        />
                    </label>
                    { errors?.password_confirmation?._errors?.map( error => (
                        <p key={ error } className='text-right text-sm text-red-700 p-0'>{ error }</p>
                    ) ) }

                    <div className="flex flex-row border rounded-md border-gray-300 p-2 gap-6 items-center">
                        <h5 className='min-w-[90px]'>Perfil</h5>
                        <RadioGroup
                            name='role'
                            inline
                            selectedValue={ userRole }
                            onChange={ handleChangeRole }
                        >
                            <Radio label="Aluno" value="user" />
                            <Radio label="Instrutor 1" value="instructor1" />
                            <Radio label="Instrutor 2" value="instructor2" />
                            <Radio label="Admin" value="admin" />
                        </RadioGroup>
                    </div>

                    <div className='flex gap-6'>
                        <Button type='reset' intent='danger'
                            className='btn ml-[auto]' text="Limpar"
                        />

                        <Button type='submit' intent='primary'
                            className='btn' text="Inserir"
                        />
                    </div>

                </form>
            </Section >

            <Section title="Filtros" className='mb-4'>
                <div className='flex flex-row gap-2 p-2 rounded-md w-full items-center'>
                    <Label htmlFor='name' className='min-w-[280px] w-full'>
                        <h5 className='min-w-[90px]'>Nome</h5>
                        <input name='name' type="text" placeholder="Nome ou Sobrenome" value={ inputValue } onChange={ e => setInputValue( e.target.value ) }
                            className='rouded rounded-md'
                        />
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

            <Section title="Usuários" className='mb-4 rounded-md'>
                <SectionCard padded={ true } className='w-full' aria-orientation='horizontal'>
                    { filteredUsers.map( ( { id, name, lastName, email, whatsapp, role, imageId } ) => (
                        <Card key={ id } elevation={ Elevation.TWO }
                            className="mb-4 gap-4 flex flex-col justify-between min-[400px]:flex-row"
                        >
                            <div className="flex flex-col w-full">
                                <H3 className="truncate">{ name } { lastName }</H3>
                                <Divider />
                                <div className="flex flex-col min-[540px]:flex-row gap-4 w-full">
                                    <div className="flex flex-col w-full">
                                        <div className="text-gray-500 truncate">{ email }</div>
                                        <div className="text-gray-500">{ whatsapp }</div>
                                        <div>Perfil: <span className="text-gray-500">{ role }</span></div>
                                    </div>
                                    <div className='grid place-content-center w-full'>
                                        <Button intent='primary' className='btn' onClick={ () => setPopupData( { open: true, id, role } ) }>Editar</Button>
                                    </div>
                                    <div className='grid place-content-center max-sm:hidden'>
                                        <Image
                                            alt='profile image'
                                            src={ imageId
                                                ? `${ process.env.NEXT_PUBLIC_API_URL }/images/${ imageId }`
                                                : DefaultUserImage
                                            }
                                            width={ 120 }
                                            height={ 120 }
                                            className='max-w-[120px] max-h-[120px] aspect-auto object-cover'
                                        />
                                    </div>
                                </div>
                            </div>
                        </Card>
                    ) ) }
                </SectionCard>
            </Section>

            <Dialog title="Mudar Perfil" onClose={ () => setPopupData( { open: false, id: "", role: "" } ) } isOpen={ popupData.open } >
                <div className='flex flex-row p-2 gap-2 justify-between'>
                    <Button intent='primary'
                        className='btn'
                        disabled={ popupData.role === "user" }
                        onClick={ () => changeRole( popupData.id, "user" ) }>
                        Aluno
                    </Button>
                    <Button intent='primary'
                        className='btn '
                        disabled={ popupData.role === "instructor1" }
                        onClick={ () => changeRole( popupData.id, "instructor1" ) }>
                        Instrutor&nbsp;1
                    </Button>
                    <Button intent='primary'
                        className='btn '
                        disabled={ popupData.role === "instructor2" }
                        onClick={ () => changeRole( popupData.id, "instructor2" ) }>
                        Instrutor&nbsp;2
                    </Button>
                    <Button intent='primary'
                        className='btn '
                        disabled={ popupData.role === "admin" }
                        onClick={ () => changeRole( popupData.id, "admin" ) }>
                        Admin
                    </Button>
                </div>
                <Section
                    title="Excluir cadastro"
                    className='w-full mb-4 p-4 rounded-md'
                    collapsible collapseProps={ { defaultIsOpen: false } }
                >
                    <div className='mx-auto mb-4 w-full flex flex-row content-stretch p-1 rounded-md bg-sky-200'>
                        <label
                            className='block w-full p-1'
                        >
                            <span>Clique no botão &quot;Excluir&quot; para excluir esse usuário permanentemente.</span>
                            <Button
                                text='Excluir'
                                intent='danger'
                                onClick={ () => handleDeleteProfile( popupData.id ) }
                                className='btn ml-auto'
                            />
                        </label>
                    </div>
                </Section>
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
