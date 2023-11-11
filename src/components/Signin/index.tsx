import { signIn, useSession } from "next-auth/react"
import { Suspense, useState } from "react"
import { NewUserSchema } from '@/schemas/models.zod';
import { ZodFormattedError } from "zod"

import InputMask from 'react-input-mask';
import { useUser } from "@/context/UserContext";

const SignIn = () => {
    const { user, setUser } = useUser()
    const { data: session } = useSession()
    const [ errors, setErrors ] = useState<ZodFormattedError<{ email: string; password?: string | undefined; }, string>>()
    const [ username, setUsername ] = useState( '' )

    const handleChangeUserName = ( e: React.ChangeEvent<HTMLInputElement> ) => {
        e.preventDefault
        setUsername( e.target.value.trim() )
    }

    const handleSubmit = async ( e: React.FormEvent<HTMLFormElement> ) => {
        e.preventDefault()
        const formData = new FormData( e.target as HTMLFormElement )
        const userInfo = Object.fromEntries( formData )
        const validation = NewUserSchema.safeParse( userInfo )
        if ( validation.success ) {
            setErrors( undefined )
            formData.delete( 'password_confirmation' )
            fetch( `${ process.env.NEXT_PUBLIC_API_URL }/users`, {
                method: 'POST',
                body: formData
            } ).then( ( res ) => res.json() ).then(
                res => {
                    console.log( 'Signin - ', session, user )
                    console.log( res )
                    const signin = signIn( 'credentials', { email: userInfo.email, password: userInfo.password, redirect: false }, '/' )
                    Promise.resolve( signin )
                } )
        } else {
            setErrors( validation?.error?.format() )
        }
    }

    return (
        <>
            <h1>Novo usuário</h1>

            <form
                onSubmit={ handleSubmit }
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
                        { ...( user?.name && { defaultValue: user?.name } ) }
                    />
                    { /* @ts-ignore */ }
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
                        { ...( user?.lastName && { defaultValue: user?.lastName } ) }
                    />
                    { /* @ts-ignore */ }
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
                        { ...( user?.email && { defaultValue: user?.email } ) }
                    />
                    { /* @ts-ignore */ }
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
                        placeholder='(00) 90000-0000'
                        { ...( user?.whatsapp && { defaultValue: user?.whatsapp } ) }
                    />
                    { /* @ts-ignore */ }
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
                    { /* @ts-ignore */ }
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
                    { /* @ts-ignore */ }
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
                        //@ts-ignore
                        placeholder='Sobre mim'
                        { ...( user?.description && { defaultValue: user?.description } ) }
                    ></textarea>
                </div>

                <div className='mx-auto min-w-[320px] max-w-[600px] w-[80vw] flex flex-col content-stretch'>
                    <label className='capitalize block pt-2 w-100' htmlFor='image'>
                        Imagem de perfil
                    </label>
                    <input
                        name='image'
                        type="file"
                        className="form rounded-md w-100"
                        accept="image/*"
                    />
                    { /* @ts-ignore */ }
                    { errors?.image?._errors?.map( error => (
                        <p key={ error } className='text-right text-sm text-red-700 p-0'>{ error }</p>
                    ) ) }
                </div>

                <div className='flex flex-row w-100 gap-2 p-2'>
                    <button type="submit"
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

export default SignIn
