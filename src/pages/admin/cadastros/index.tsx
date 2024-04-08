import DefaultUserImage from '@public/assets/images/default_profile.jpg'
import WithAuth from '@/(components)/WithAuth';
import Image from 'next/image';
import InputMask, { ReactInputMask } from 'react-input-mask';
import { danger, success, useToaster, warn } from '@/(context)/toasterctx';
import { NewUserSchema } from '@/(schemas)/models.zod';
import { IFullUser } from '@/(types)/models'
import {
    Button,
    Card,
    Dialog,
    Elevation,
    Label,
    Section,
    SectionCard,
    RadioGroup,
    Radio,
    H3,
    Divider,
    H1,
    SwitchCard
} from '@blueprintjs/core'
import { ChangeEvent, FormEvent, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ZodFormattedError } from 'zod';
import api from '@/(lib)/axios';
import InputPassword from '@/(components)/InputPassword';
import useSWR from 'swr';
import Loading from '@/(components)/Loading';
import { useSession } from 'next-auth/react';

interface IError {
    name: string[];
    lastName?: string[];
    email: string[];
    whatsapp?: string[];
    password: string[];
    password_confirmation: string[];
}

const AdminProfileComponent = () => {
    const { data: session } = useSession()
    const { setToast } = useToaster()
    const [ errors, setErrors ] = useState<ZodFormattedError<IError, string>>()
    const [ userRole, setUserRole ] = useState( 'user' )
    const [ inputValue, setInputValue ] = useState( '' )
    const [ isAdmin, setIsAdmin ] = useState( false )
    const [ filterOptions, setFilterOptions ] = useState<{ isAdmin: boolean, isInstructor: boolean }>( { isAdmin: false, isInstructor: false } );
    const [ whats, setWhats ] = useState( '' )
    const [ popupData, setPopupData ] = useState( { open: false, id: '', role: '', isAdmin: false } )
    const { data: users, mutate, isLoading } = useSWR( '/users', async () => {
        const { data } = await api.client.get( '/users' )
        return data as IFullUser[]
    } )
    const passwordRef = useRef<HTMLInputElement>( null )
    const [ isFetching, setIsFetching ] = useState( false )

    const filteredUsers = useMemo( () => users?.filter( user => {
        if ( inputValue === '' ) {
            return user;
        }
        return (
            user.name.toLocaleLowerCase().includes( inputValue.toLowerCase() ) ||
            user?.lastName?.toLocaleLowerCase().includes( inputValue.toLowerCase() ) ||
            user?.email?.includes( inputValue.toLowerCase() ) ||
            user?.whatsapp?.includes( inputValue )
        )
    } )
        .filter( user => filterOptions.isAdmin ? user.isAdmin : user )
        .filter( user => filterOptions.isInstructor ? user.role.startsWith( 'instructor' ) : user )
        , [ filterOptions, inputValue, users ] );

    const changeRole = useCallback( ( id: string, role: 'user' | 'instructor1' | 'instructor2' ) => {
        api.client.post(
            `/roles/${ id }`,
            { role },
        )
            .then( ( status ) => {
                if ( status.status === 200 ) {
                    mutate()
                    setToast( success( 'Perfil alterado com sucesso' ) )
                    setPopupData( { ...popupData, role } )
                } else {
                    setToast( danger( 'Erro ao alterar perfil' ) )
                }
            } )
            .catch( error => {
                setToast( danger( 'Erro ao alterar perfil' ) )
                console.log( error )
            } )
    }, [ mutate, setToast, popupData ] )

    const handleChangeRole = ( event: FormEvent<HTMLInputElement> ) => {
        const { value } = ( event as ChangeEvent<HTMLInputElement> ).target
        setUserRole( value );
    };

    const changeIsAdmin = useCallback( async ( id: string ) => {
        await api.client.patch( `/users/${ id }`, { isAdmin: !popupData?.isAdmin } )
            .then( ( status ) => {
                if ( status.status === 200 ) {
                    mutate()
                    setToast( success( 'Perfil alterado com sucesso' ) )
                    setPopupData( { ...popupData, isAdmin: !popupData.isAdmin } )
                } else {
                    setToast( danger( 'Erro ao alterar perfil' ) )
                }
            } )
            .catch( error => {
                setToast( danger( 'Erro ao alterar perfil' ) )
                console.log( error )
            } )
    }, [ mutate, popupData, setToast ] )

    const handleCreateUser = useCallback( ( e: FormEvent<HTMLFormElement> ) => {
        e.preventDefault()
        const formData = new FormData( e.target as HTMLFormElement )
        formData.append( 'isAdmin', String( isAdmin ) )
        const userData = Object.fromEntries( formData )
        const validation = NewUserSchema.safeParse( userData )
        if ( validation.success ) {
            setErrors( undefined )
            console.log( whats )
            api.client.post( `/users`, userData )
                .then( ( { status } ) => {
                    if ( status === 201 || status === 200 ) {
                        ( e.target as HTMLFormElement ).reset()
                        setWhats( '' )
                        setUserRole( 'user' )
                        setIsAdmin( false )
                        mutate()
                        setToast( success( 'Usuário criado com sucesso' ) )
                    }
                } )
                .catch( ( { response } ) => {
                    console.log( response.data )
                    setToast( danger( `Erro ao criar o usuário: ${ response.data }` ) )
                    if ( response.status === 400 ) {
                        setErrors( { email: { _errors: [ 'Já existe um usuário com o e-mail informado' ] } } as ZodFormattedError<IError, string> )
                    }
                } )
        } else {
            setErrors( validation?.error?.format() )
            setToast( warn( `Verifique os dados digitados` ) )
        }
    }, [ isAdmin, mutate, setToast, whats ] )

    const handleDeleteProfile = ( id: string ) => {
        api.client.delete( `/users/${ id }` )
            .then( ( { status } ) => {
                if ( status === 204 || status === 200 ) {
                    mutate()
                    setPopupData( { open: false, id: '', role: '', isAdmin: false } )
                } else {
                    setToast( danger( 'Erro ao deletar o usuário' ) )
                }
            } )
            .catch( error => {
                setToast( danger( 'Erro ao deletar o usuário' ) )
                console.log( error )
            } )
    }

    const handleupdatePassword = ( id: string ) => {
        setIsFetching( true )
        try {
            if ( !passwordRef.current?.value || passwordRef.current?.value?.length < 2 ) {
                setToast( danger( 'Insira uma senha com no mínimo 6 caracteres' ) )
                return
            }
            api.client.patch( `/users/${ id }`, { password: passwordRef.current?.value } )
                .then( ( { status } ) => {
                    if ( status === 200 || status === 204 ) {
                        setToast( success( 'Senha alterada com sucesso' ) )
                    }
                } )
        } catch ( error ) {
            setToast( danger( 'Erro ao alterar a senha' ) )
            console.log( error )
        } finally {
            setIsFetching( false )
        }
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
                        <h5 className='w-[96px]'>Nome</h5>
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
                    ><h5 className='w-[96px]'>Sobrenome</h5>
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
                    ><h5 className='w-[96px]'>Email</h5>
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
                    ><h5 className='w-[96px]'>WhatsApp</h5>
                        <InputMask
                            type='tel'
                            mask="(99) 99999-9999"
                            id="whatsapp"
                            name='whatsapp'
                            placeholder="(41) 9xxxx-xxxx"
                            value={ whats }
                            onChange={ e => setWhats( e.target.value ) }
                        />
                    </label>
                    { errors?.whatsapp?._errors?.map( error => (
                        <p key={ error } className='text-right text-sm text-red-700 p-0'>{ error }</p>
                    ) ) }

                    <label
                        className='w-full flex flex-row gap-6'
                    ><h5 className='w-[96px]'>Password</h5>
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
                    ><h5 className='w-[96px]'>Confirmar senha</h5>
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
                        <h5 className='w-[96px]'>Perfil</h5>
                        <RadioGroup
                            name='role'
                            inline
                            selectedValue={ userRole }
                            onChange={ handleChangeRole }
                        >
                            <Radio label="Aluno" value="user" />
                            <Radio label="Professor 1" value="instructor1" />
                            <Radio label="Professor 2" value="instructor2" />
                        </RadioGroup>
                        { session?.user.isAdmin && (
                            <SwitchCard
                                checked={ isAdmin }
                                alignIndicator='right'
                                compact={ true }
                                label='Admin: '
                                elevation={ 1 }
                                onChange={ () => setIsAdmin( !isAdmin ) }
                                className='px-2 w-fit ml-auto'
                            />
                        ) }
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
                    <Label htmlFor='name' className='min-w-[280px] w-full !m-auto'>
                        <h5 className='w-[96px]'>Nome</h5>
                        <input name='name' type="text" placeholder="Termo da busca" value={ inputValue } onChange={ e => setInputValue( e.target.value ) }
                            className='rouded rounded-md !m-0'
                        />
                    </Label>
                    <SwitchCard
                        checked={ filterOptions.isAdmin }
                        alignIndicator='right'
                        compact={ true }
                        onChange={ () => setFilterOptions( ( prev ) => ( { ...prev, isAdmin: !prev.isAdmin } ) ) }
                        label='Admin: '
                        className='px-2 w-fit'
                        elevation={ 1 }
                    />
                    <SwitchCard
                        checked={ filterOptions.isInstructor }
                        alignIndicator='right'
                        compact={ true }
                        onChange={ () => setFilterOptions( ( prev ) => ( { ...prev, isInstructor: !prev.isInstructor } ) ) }
                        label='Professor: '
                        className='px-2 w-fit'
                        elevation={ 1 }
                    />
                </div>
            </Section>

            <Section title="Usuários" className='mb-4 rounded-md'>
                { isLoading
                    ? <Loading className='m-auto' />
                    : <SectionCard padded={ true } className='w-full' aria-orientation='horizontal'>
                        { filteredUsers?.map( ( { id, name, lastName, email, whatsapp, role, isAdmin, imageId } ) => (
                            <Card key={ id } elevation={ Elevation.TWO }
                                className="mb-4 gap-4 flex flex-col justify-between min-[400px]:flex-row"
                            >
                                <div className="flex flex-col w-full">
                                    <H3 className="truncate">{ name } { lastName }</H3>
                                    <Divider />
                                    <div className="flex flex-col min-[540px]:flex-row gap-4 w-full">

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

                                        <div className="flex flex-col w-full">
                                            <p className="text-gray-500 truncate">{ email }</p>
                                            <p className="text-gray-500">{ whatsapp }</p>
                                            <p className='flex flex-row gap-2'>Perfil: <span className="text-gray-500">{ role }</span></p>
                                        </div>

                                        <div className='grid place-content-center gap-2'>
                                            { session?.user.isAdmin && (
                                                <SwitchCard
                                                    checked={ isAdmin }
                                                    alignIndicator='right'
                                                    compact={ true }
                                                    onClick={ () => changeIsAdmin( id ) }
                                                    label='Admin: '
                                                    className='mb-4 w-fit'
                                                />
                                            ) }
                                            <Button intent='primary' className='btn' onClick={ () => setPopupData( { open: true, id, role, isAdmin } ) }>Editar</Button>
                                        </div>

                                    </div>
                                </div>
                            </Card>
                        ) ) }
                    </SectionCard>
                }
            </Section>

            <Dialog title="Mudar Perfil" onClose={ () => setPopupData( { open: false, id: "", role: "", isAdmin: false } ) } isOpen={ popupData.open } >
                <div className='flex flex-row p-2 gap-2 justify-around'>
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
                        Professor&nbsp;1
                    </Button>
                    <Button intent='primary'
                        className='btn '
                        disabled={ popupData.role === "instructor2" }
                        onClick={ () => changeRole( popupData.id, "instructor2" ) }>
                        Professor&nbsp;2
                    </Button>
                </div>

                <Section
                    title="Mudar senha"
                    className='w-full mb-4 p-4 rounded-md'
                    collapsible collapseProps={ { defaultIsOpen: false } }
                >
                    <div
                        className='mx-auto mb-4 w-full flex flex-row content-stretch p-1 rounded-md bg-sky-200'
                    >
                        <label
                            className='block w-full p-1'
                        >
                            <InputPassword
                                name="password"
                                autoComplete="off"
                                placeholder="Nova senha"
                                ref={ passwordRef }
                            />
                            <Button
                                text='Alterar'
                                intent='primary'
                                onClick={ () => handleupdatePassword( popupData.id ) }
                                className='btn ml-auto'
                            />
                        </label>
                    </div>
                </Section>

                <Section
                    title="Excluir cadastro"
                    className='w-full mb-4 p-4 rounded-md'
                    collapsible collapseProps={ { defaultIsOpen: false } }
                >
                    <div className='mx-auto mb-4 w-full flex flex-row content-stretch p-1 rounded-md bg-red-200'>
                        <div
                            className='flex flex-row w-full p-1'
                        >
                            <span>Clique no botão &quot;Excluir&quot; para excluir esse usuário permanentemente.</span>
                            <Button
                                text='Excluir'
                                intent='danger'
                                onClick={ () => handleDeleteProfile( popupData.id ) }
                                className='btn ml-auto'
                            />
                        </div>
                    </div>
                </Section>
            </Dialog >
        </>
    )
}

const AdminProfile = () => (
    <WithAuth role='instructor'>
        <AdminProfileComponent />
    </WithAuth>
)

export default AdminProfile
