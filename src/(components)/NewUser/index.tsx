import { signIn } from "next-auth/react"
import { useEffect, useRef, useState } from "react"
import { NewUserSchema } from '@/(schemas)/models.zod';
import { ZodFormattedError } from "zod"

import InputMask from 'react-input-mask';
import { useToaster } from "@/(context)/toasterctx";
import api from "@/(lib)/axios";
import { Button, H1 } from "@blueprintjs/core";
import InputPassword from "../InputPassword";

interface IError {
    name?: string[];
    lastName?: string[];
    email?: string[];
    whatsapp?: string[];
    password?: string[];
    password_confirmation?: string[];
    image?: string[];
}

const NewUser = () => {
    const [ errors, setErrors ] = useState<ZodFormattedError<IError, string>>()
    const [ username, setUsername ] = useState( '' )
    const imageForm = useRef<HTMLFormElement>( null )
    const inputImageRef = useRef<HTMLInputElement>( null )
    const userForm = useRef<HTMLFormElement>( null )
    const { setToast } = useToaster()

    const handleChangeUserName = ( e: React.ChangeEvent<HTMLInputElement> ) => {
        e.preventDefault
        setUsername( e.target.value.trim() )
    }

    const createImage = async () => {
        const hasFile = !!inputImageRef?.current?.files?.length
        if ( !hasFile ) return null
        const formData = imageForm.current ? new FormData( imageForm?.current ) : null
        if ( !formData ) return null
        formData.append( 'name', 'Imagem do perfil' )
        const imageData = await api.client.post( `/images`, formData, { headers: { 'Content-Type': 'multipart/form-data' } } )
        return imageData.data
    }

    const handleSubmit = async () => {
        try {
            if ( !userForm.current ) return
            const formData = new FormData( userForm.current )
            const userInfo = Object.fromEntries( formData )
            const validation = NewUserSchema.safeParse( userInfo )
            if ( validation.success ) {
                setErrors( undefined );
                delete userInfo.password_confirmation;
                const imageId = await createImage()
                console.log( imageId )
                if ( imageId ) {
                    userInfo.imageId = imageId
                }
                const res = await api.client.post( `/users`, userInfo );
                switch ( res.status ) {
                    case 201:
                        await signIn( 'credentials-login', { email: userInfo.email, password: userInfo.password, redirect: false }, '/' );
                        break
                    case 400:
                        setToast( {
                            message: res.data,
                            intent: 'warning',
                            icon: 'warning-sign',
                        } )
                        break
                    default:
                        setToast( {
                            message: 'Erro ao criar usuário. (Signin error)',
                            intent: 'danger',
                            icon: 'warning-sign',
                        } );
                }
            } else {
                setErrors( validation?.error?.format() )
                setToast( {
                    message: 'Verifique os dados informados e tente novamente.',
                    intent: 'warning',
                    icon: 'warning-sign',
                } );
            }
        } catch ( error: any ) {
            console.log( error?.response?.data )
            setToast( {
                message: `Erro ao criar usuário. ${ error?.response?.data }`,
                intent: 'danger',
                icon: 'warning-sign',
            } );
            if ( error.response.status === 400 ) {
                setErrors( { email: { _errors: [ error?.response?.data ] } } as ZodFormattedError<IError, string> )
            }
        }
    }

    return (
        <>
            <H1>Novo usuário</H1>

            <form
                ref={ imageForm }
                className='my-2 mx-auto min-w-[320px] max-w-[600px] w-[80vw] flex flex-col content-stretch gap-2'
            >
                <div className='mx-auto min-w-[320px] max-w-[600px] w-[80vw] flex flex-col content-stretch'>
                    <label className='capitalize block pt-2 w-100' htmlFor='image'>
                        Imagem de perfil
                    </label>
                    <input
                        ref={ inputImageRef }
                        name='image'
                        type="file"
                        className="form rounded-md w-100"
                        accept="image/webp, image/png, image/jpg"
                    />
                    { errors?.image?._errors?.map( error => (
                        <p key={ error } className='text-right text-sm text-red-700 p-0'>{ error }</p>
                    ) ) }
                </div>
            </form>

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
                        value={ username }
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
                    />
                    { errors?.whatsapp?._errors?.map( error => (
                        <p key={ error } className='text-right text-sm text-red-700 p-0'>{ error }</p>
                    ) ) }
                </div>

                <div className='mx-auto min-w-[320px] max-w-[600px] w-[80vw] flex flex-col content-stretch'>
                    <label
                        className='capitalize block pt-2 w-100'
                        htmlFor='password'
                    >Senha</label>
                    <InputPassword
                        name='password'
                        autoComplete='password'
                        placeholder='Abc123#'
                    />
                    { errors?.password?._errors?.map( error => (
                        <p key={ error } className='text-right text-sm text-red-700 p-0'>{ error }</p>
                    ) ) }
                </div>

                <div className='mx-auto min-w-[320px] max-w-[600px] w-[80vw] flex flex-col content-stretch'>
                    <label
                        className='capitalize block pt-2 w-100'
                        htmlFor='password_confirmation'
                    >Senha</label>
                    <InputPassword
                        name='password_confirmation'
                        autoComplete='password_confirmation'
                        placeholder='Abc123#'
                    />
                    { errors?.password_confirmation?._errors?.map( error => (
                        <p key={ error } className='text-right text-sm text-red-700 p-0'>{ error }</p>
                    ) ) }
                </div>

                <div className='mx-auto min-w-[320px] max-w-[600px] w-[80vw] flex flex-col content-stretch'>
                    <label className='capitalize block pt-2 w-100' htmlFor='description'>
                        Descrição
                    </label>
                    <textarea
                        name='description'
                        cols={ 30 }
                        rows={ 10 }
                        placeholder='Sobre mim'
                    ></textarea>
                </div>

                <div className='flex flex-row w-100 gap-2 p-2'>
                    <Button type="button"
                        intent='primary'
                        onClick={ handleSubmit }
                        className="btn"
                    >Enviar</Button>
                    <Button type="reset"
                        intent='danger'
                        className="btn"
                    >Limpar</Button>
                </div>

            </form >

        </>
    )
}

export default NewUser
