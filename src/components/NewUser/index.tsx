import { signIn } from "next-auth/react"
import { useEffect, useRef, useState } from "react"
import { NewUserSchema } from '@/schemas/models.zod';
import { ZodFormattedError } from "zod"

import InputMask from 'react-input-mask';
import { useToaster } from "@/context/ToasterContext";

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
    const formRef1 = useRef<HTMLFormElement>()
    const formRef2 = useRef<HTMLFormElement>()
    const { setToast } = useToaster()

    const handleChangeUserName = ( e: React.ChangeEvent<HTMLInputElement> ) => {
        e.preventDefault
        setUsername( e.target.value.trim() )
    }
    // prevent this code to run
    const createImage = async () => {
        if ( formRef1!.current ) {
            const formData = new FormData( formRef1.current )
            formData.append( 'name', 'Imagem do perfil' )
            const imageData = await fetch( `${ process.env.NEXT_PUBLIC_API_URL }/images`, {
                method: 'POST',
                body: formData
            } )
            const imageId = await imageData.json()
            return imageId
        }
    }

    const handleSubmit = async () => {
        try {
            const formData = new FormData( formRef2.current )
            const userInfo = Object.fromEntries( formData )
            const validation = NewUserSchema.safeParse( userInfo )
            if ( validation.success ) {
                setErrors( undefined );
                delete userInfo.password_confirmation;
                const imageId = await createImage()
                if ( imageId ) {
                    userInfo.imageId = imageId
                }
                console.log( userInfo )
                const res = await fetch( `${ process.env.NEXT_PUBLIC_API_URL }/users`, {
                    method: 'POST',
                    headers: { "Content-Type": "application/json; charset=UTF-8" },
                    body: JSON.stringify( userInfo )
                } );
                if ( res.ok ) {
                    const signin = await signIn( 'credentials', { email: userInfo.email, password: userInfo.password, redirect: false }, '/' );
                    Promise.resolve( signin );
                } else {
                    setToast( {
                        message: 'Erro ao logar usuário. (Signin error)',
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
        } catch ( error ) {
            console.log( error )
            setToast( {
                message: 'Erro ao criar usuário. (Fetch error)',
                intent: 'danger',
                icon: 'warning-sign',
            } );
        }
    }

    return (
        <>
            <h1>Novo usuário</h1>

            <form
                ref={ formRef1 }
                onchange=''
                onsubmit=''
                className='my-2 mx-auto min-w-[320px] max-w-[600px] w-[80vw] flex flex-col content-stretch gap-2'
            >
                <div className='mx-auto min-w-[320px] max-w-[600px] w-[80vw] flex flex-col content-stretch'>
                    <label className='capitalize block pt-2 w-100' htmlFor='image'>
                        Imagem de perfil
                    </label>
                    <input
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
                ref={ formRef2 }
                onchange=''
                onsubmit=''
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
                    <input
                        name='password'
                        type='password'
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
                    <input
                        name='password_confirmation'
                        type='password'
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
                    <button type="button"
                        onClick={ handleSubmit }
                        className="btn"
                    >Enviar</button>
                    <button type="reset"
                        className="btn"
                    >Limpar</button>
                </div>

            </form >

        </>
    )
}

export default NewUser
