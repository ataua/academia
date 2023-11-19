'use client'
import { useState } from "react"
import { signIn } from "next-auth/react"
import { LoginSchema } from "@/schemas/models.zod"
import { ZodFormattedError } from "zod"

import { IUser } from "@/types/models"
import { defaultUser, useUser } from "@/(context)/userctx"
import { useToaster } from "@/(context)/toasterctx"

const Login = () => {
    const { setUser } = useUser()
    const { setToast } = useToaster()
    const [ errors, setErrors ] = useState<ZodFormattedError<{ email: string; password?: string | undefined; }, string>>()

    const handleSubmit = async ( e: React.FormEvent<HTMLFormElement> ) => {
        e.preventDefault()
        const formData = new FormData( e.target as HTMLFormElement )
        const data = Object.fromEntries( formData )
        const validation = LoginSchema.safeParse( data )
        if ( validation.success ) {
            setErrors( undefined )
            try {
                const res = await signIn( 'credentials', { email: data.email, password: data.password, redirect: false }, '/' );

                if ( res?.error ) {
                    setToast( {
                        message: 'Usuário não encontrado ou senha incorreta. (Credentials Error)',
                        intent: 'danger',
                        icon: 'warning-sign',
                    } );
                } else {
                    const response = await fetch( `${ process.env.NEXT_PUBLIC_API_URL }/users/email`, {
                        method: 'POST',
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify( { email: data.email, password: data.password } )
                    } );

                    const userData = await response.json();

                    if ( userData.id ) {
                        setUser( userData as unknown as IUser );
                    } else {
                        setUser( defaultUser )
                        setToast( {
                            message: 'Usuário não encontrado ou senha incorreta. (Fetch "email" error)',
                            intent: 'danger',
                            icon: 'warning-sign',
                        } );
                    }
                }
            } catch ( error ) {
                // Handle any errors that occurred during the async/await operations
                console.error( error );
                setToast( {
                    message: 'Erro ao enviar dados. (Fetch error)',
                    intent: 'danger',
                    icon: 'warning-sign',
                } );
            }
        } else {
            console.log( validation?.error?.format() );
            setErrors( validation?.error?.format() )
        }
    }

    return <>
        <h1>Login</h1>
        <form
            onSubmit={ handleSubmit }
            className='my-2 mx-auto min-w-[320px] max-w-[600px] w-[80vw] flex flex-col content-stretch gap-2'
        >

            <div className='mx-auto min-w-[320px] max-w-[600px] w-[80vw] flex flex-col content-stretch'>
                <label className='capitalize block pt-2 w-100' htmlFor='email'>E-mail</label>
                <input name='email' type='email' autoComplete='email' placeholder='abc@def.ghi' className="form rounded-md w-100" />
                { errors?.email?._errors?.map( error => (
                    <p key={ error } className='text-right text-sm text-red-700 p-0'>{ error }</p>
                ) ) }
            </div >

            <div className='mx-auto min-w-[320px] max-w-[600px] w-[80vw] flex flex-col content-stretch'>
                <label className='capitalize block pt-2 w-100' htmlFor='password'>Password</label>
                <input name='password' type='password' autoComplete='password' placeholder='Aa12!@' className="form rounded-md w-100" />
                { errors?.password?._errors?.map( error => (
                    <p key={ error } className='text-right text-sm text-red-700 p-0'>{ error }</p>
                ) ) }
            </div >


            <div className='flex flex-row w-100 gap-2 p-2'>

                {/* <button
                    type="button"
                    className="btn"
                    onClick={ () => signIn( 'email' ) }
                >Esqueci a senha</button> */}

                <button
                    type="submit"
                    className="btn"
                >Enviar</button>

                <button
                    type="reset"
                    onClick={ () => setErrors( undefined ) }
                    className="btn"
                >Limpar</button>

            </div>
        </form >

    </>
}

export default Login
