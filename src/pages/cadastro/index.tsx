import { useToaster } from "@/(context)/toasterctx";
import { UpdateUserSchema } from "@/(schemas)/models.zod";
import { signOut, useSession } from "next-auth/react";
import { Suspense, useRef, useState } from 'react';
import { ZodFormattedError } from "zod";
import axios from "axios";
import WithAuth from "@/(components)/WithAuth";
import InputMask from 'react-input-mask'
import Image from "next/image";
import DefaultUserImage from '@public/assets/images/default_profile.jpg'
import {
    Button,
    Section,
    Dialog,
    H1
} from "@blueprintjs/core";
import Loading from "@/(components)/Loading";
import api from "@/(lib)/axios";
import InputPassword from "@/(components)/InputPassword";

interface IError {
    name?: string[];
    lastName?: string[];
    email?: string[];
    whatsapp?: string[];
    password?: string[];
    password_confirmation?: string[];
    image?: string[];
}

const ProfileComponent = () => {
    const [ errors, setErrors ] = useState<ZodFormattedError<IError, string>>()
    const { data: session, update } = useSession()
    const [ username, setUsername ] = useState( session?.user?.name )
    const { setToast } = useToaster()
    const [ openImagePopup, setOpenImagePopup ] = useState( false )
    const [ selectedImage, setSelectedImage ] = useState<string>();
    const imageForm = useRef<HTMLFormElement>( null )
    const userForm = useRef<HTMLFormElement>( null )

    const handleChangeUserName = ( e: React.ChangeEvent<HTMLInputElement> ) => {
        e.preventDefault()
        setUsername( e.target.value.trim() )
    }

    const changeUserImage = ( event: React.ChangeEvent<HTMLInputElement> ) => {
        event.preventDefault();
        if ( event.target.files && event.target.files[ 0 ] ) {
            const image = event.target.files[ 0 ];
            setSelectedImage( URL.createObjectURL( image ) );
        };
    }

    const updateImage = ( event: React.FormEvent<HTMLFormElement> ) => {
        event.preventDefault();
        const formData = imageForm.current ? new FormData( imageForm?.current ) : null
        formData?.append( 'name', 'Imagem do perfil' )
        api.client.post(
            `/images`,
            formData,
            { headers: { 'Content-Type': 'multipart/form-data' } }
        )
            .then( ( { data: imageId } ) => {
                api.client.patch(
                    `/users/${ session?.user?.id }`,
                    { imageId },
                )
                    .then( ( { data, status } ) => {
                        if ( status === 200 ) {
                            setToast( {
                                message: 'Imagem atualizada com sucesso',
                                intent: 'success',
                                icon: 'tick',
                                key: Date.now()
                            } )
                            update( { user: { ...session?.user, imageId } } )
                        } else {
                            console.log( data )
                        }
                    } )
            } )
            .catch( ( error ) => {
                console.log( error )
                setToast( {
                    message: 'Erro ao atualizar imagem',
                    intent: 'danger',
                    icon: 'error',
                    key: Date.now()
                } )
            } )
    }

    const handleSubmit = async () => {
        if ( !userForm.current ) return
        const formData = new FormData( userForm.current )
        const userInfo = Object.fromEntries( formData )
        const validation = UpdateUserSchema.safeParse( userInfo )
        if ( validation.success ) {
            setErrors( undefined )
            delete userInfo?.password_confirmation;
            api.client.patch(
                `/users/${ session?.user?.id }`,
                userInfo
            )
                .then( ( { data, status } ) => {
                    if ( status === 200 ) {
                        update( { user: data } )
                        setToast( {
                            message: 'Usuário atualizado com sucesso',
                            intent: 'success',
                            icon: 'tick',
                            key: Date.now()
                        } )
                    }
                } )
                .catch( ( { response } ) => {
                    console.log( { response } )
                    setToast( {
                        message: `Erro ao atualizar o usuário. ${ response.data }`,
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
                message: 'Erro ao validar dados',
                intent: 'danger',
                icon: 'error',
                key: Date.now()
            } )
        }
    }
    const handleDeleteProfile = async () => {
        await api.client.delete( `/users/${ session?.user?.id }` )
        signOut( { redirect: true, callbackUrl: "/" } )
    }

    return (
        <Suspense fallback={ <Loading /> }>
            <H1>Cadastro</H1>

            <Section title="Alterar Imagem" className='w-full mb-4 rounded-md'>

                <div className="flex flex-row align-center justify-evenly p-4">
                    <Image
                        src={ session?.user?.imageId
                            ? `${ process.env.NEXT_PUBLIC_API_URL }/images/${ session?.user?.imageId }`
                            : DefaultUserImage
                        }
                        alt='imagem do perfil'
                        width={ 200 }
                        height={ 200 }
                    />

                    <Button intent='primary' className='btn self-center' onClick={ () => setOpenImagePopup( true ) }>Alterar</Button>
                </div>

                <Dialog
                    title="Alterar imagem"
                    onClose={ () => setOpenImagePopup( false ) }
                    isOpen={ openImagePopup }
                >
                    <div className='flex flex-col p-10 gap-5'>
                        <form
                            onSubmit={ updateImage }
                            ref={ imageForm }
                            className='my-2 mx-auto w-full flex flex-col gap-4'
                        >
                            { selectedImage && (
                                <Image
                                    src={ selectedImage }
                                    alt="Selected Image"
                                    width={ 250 } height={ 250 }
                                    priority={ false }
                                    className='mx-auto object-cover bg-white my-2 rounded-sm border-slate-200 border-1'
                                />
                            ) }
                            <input
                                name='image'
                                type="file"
                                className={ `form rounded-md w-100 ${ selectedImage && 'hidden' }` }
                                accept="image/webp, image/png, image/jpg"
                                onChange={ changeUserImage }
                            />

                            <div className='flex flex-row justify-evenly mt-4'>
                                <Button
                                    type='submit'
                                    className='btn m-auto justify-self-center w-[100px]'
                                    intent='primary'
                                    disabled={ !selectedImage }
                                >Ok</Button>
                                <Button
                                    type='reset'
                                    className='btn m-auto justify-self-center w-[100px]'
                                    intent='danger'
                                    onClick={ () => setSelectedImage( undefined ) }
                                    disabled={ !selectedImage }
                                >Limpar</Button>
                            </div>
                        </form>
                    </div>
                </Dialog>
            </Section>

            <Section title="Alterar Cadastro" className='w-full mb-4 rounded-md'>
                <form
                    ref={ userForm }
                    className='my-2 mx-auto min-w-[320px] max-w-[600px] w-[80vw] flex flex-col content-stretch gap-2'
                >
                    <div className='mx-auto min-w-[320px] max-w-[600px] w-[80vw] flex flex-col content-stretch'>
                        <label
                            className='capitalize block pt-2 w-100'
                            htmlFor='name'
                        >Nome</label>
                        <input
                            name='name'
                            type='text'
                            autoComplete='name'
                            placeholder='Nome'
                            value={ username || '' }
                            onChange={ handleChangeUserName }
                        />
                        { errors?.name?._errors?.map( error => (
                            <p key={ error } className='text-right text-sm text-red-700 p-0'>{ error }</p>
                        ) ) }
                    </div>

                    <div className='mx-auto min-w-[320px] max-w-[600px] w-[80vw] flex flex-col content-stretch'>
                        <label
                            className='capitalize block pt-2 w-100'
                            htmlFor='lastName'
                        >Sobrenome</label>
                        <input
                            name='lastName'
                            type='text'
                            autoComplete='lastName'
                            placeholder='Sobrenome'
                            defaultValue={ session?.user?.lastName }
                        />
                        { errors?.lastName?._errors?.map( error => (
                            <p key={ error } className='text-right text-sm text-red-700 p-0'>{ error }</p>
                        ) ) }
                    </div>

                    <div className='mx-auto min-w-[320px] max-w-[600px] w-[80vw] flex flex-col content-stretch'>
                        <label
                            className='capitalize block pt-2 w-100'
                            htmlFor='email'
                        >E-mail</label>
                        <input
                            name='email'
                            type='email'
                            autoComplete='email'
                            placeholder='meu@email.example'
                            defaultValue={ session?.user?.email }
                        />
                        { errors?.email?._errors?.map( error => (
                            <p key={ error } className='text-right text-sm text-red-700 p-0'>{ error }</p>
                        ) ) }
                    </div>

                    <div className='mx-auto min-w-[320px] max-w-[600px] w-[80vw] flex flex-col content-stretch'>
                        <label
                            className='capitalize block pt-2 w-100'
                            htmlFor='whatsapp'
                        >WhatsApp</label>
                        <InputMask
                            name='whatsapp'
                            type='text'
                            mask='(99) 99999-9999'
                            autoComplete='whatsapp'
                            placeholder='(00) 00000-0000'
                            defaultValue={ session?.user?.whatsapp }
                        />
                        { errors?.whatsapp?._errors?.map( error => (
                            <p key={ error } className='text-right text-sm text-red-700 p-0'>{ error }</p>
                        ) ) }
                    </div>
                    <Section
                        title="Alterar Senha"
                        className='w-full mb-4 p-4'
                        collapsible collapseProps={ { defaultIsOpen: false } }
                    >
                        <div className='mx-auto mb-4 w-full flex flex-row content-stretch p-1 rounded-md bg-sky-200'>
                            <label
                                className='block w-full'
                            >
                                <span className="w-24">Senha</span>
                                <InputPassword
                                    name='password'
                                    autoComplete='password'
                                    placeholder='Abc123#'
                                />
                            </label>
                        </div>
                        { errors?.password?._errors?.map( error => (
                            <p key={ error } className='text-right text-sm text-red-700 p-0'>{ error }</p>
                        ) ) }

                        <div className='mx-auto w-full flex flex-row content-stretch p-1 rounded-md bg-sky-200'>
                            <label
                                className='flex w-full'
                            >
                                <span className="w-24">Confirme a Senha</span>
                                <InputPassword
                                    name='password_confirmation'
                                    autoComplete='password_confirmation'
                                    placeholder='Abc123#'
                                    className='w-full'
                                />
                            </label>
                        </div>
                        { errors?.password_confirmation?._errors?.map( error => (
                            <p key={ error } className='text-right text-sm text-red-700 p-0'>{ error }</p>
                        ) ) }
                    </Section>

                    <div className='mx-auto min-w-[320px] max-w-[600px] w-[80vw] flex flex-col content-stretch'>
                        <label className='capitalize block pt-2 w-100' htmlFor='description'>
                            Descrição
                        </label>
                        <textarea
                            name='description'
                            cols={ 30 }
                            rows={ 10 }
                            placeholder='Sobre mim'
                            defaultValue={ session?.user?.description }
                        ></textarea>
                    </div>

                    <div className='flex flex-row w-100 gap-2 p-2'>
                        <Button type="button"
                            intent="primary"
                            onClick={ handleSubmit }
                            className="btn"
                        >Enviar</Button>
                        <Button type="reset"
                            intent='danger'
                            className="btn"
                        >Limpar</Button>
                    </div>

                </form >
            </Section>

            <Section
                title="Excluir cadastro"
                className='w-full mb-4 p-4 rounded-md'
                collapsible collapseProps={ { defaultIsOpen: false } }
            >
                <div className='mx-auto mb-4 w-full flex flex-row content-stretch px-2 py-1 rounded-md bg-sky-200'>
                    <span>Clique no botão &quot;Excluir&quot; para excluir seu cadastro permanentemente.</span>
                    <Button
                        text='Excluir'
                        intent='danger'
                        onClick={ handleDeleteProfile }
                        className='btn ml-auto'
                    />
                </div>
            </Section>
        </Suspense>
    )
}

const Profile = () => (
    <WithAuth role='user'>
        <ProfileComponent />
    </WithAuth>
)

export default Profile
