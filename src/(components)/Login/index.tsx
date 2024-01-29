'use client'
import { useState } from "react"
import { signIn } from "next-auth/react"
import { LoginSchema } from "@/(schemas)/models.zod"
import { ZodFormattedError } from "zod"
import { useToaster } from "@/(context)/toasterctx"
import { Button, H1, InputGroup } from "@blueprintjs/core"
import { TbEye, TbEyeClosed } from "react-icons/tb";
import InputPassword from "../InputPassword"

const Login = () => {
    const { setToast } = useToaster()
    const [ errors, setErrors ] = useState<ZodFormattedError<{ email: string; password?: string | undefined; }, string>>()
    const [ pwdType, setPwdType ] = useState( 'password' )

    const handleSubmit = async ( e: React.FormEvent<HTMLFormElement> ) => {
        e.preventDefault()
        const formData = new FormData( e.target as HTMLFormElement )
        const data = Object.fromEntries( formData )
        const validation = LoginSchema.safeParse( data )
        if ( validation.success ) {
            setErrors( undefined )
            try {
                const res = await signIn( 'credentials-login', { email: data.email, password: data.password, redirect: false }, '/' );

                if ( res?.error ) {
                    console.log( data, res )
                    setToast( {
                        message: 'Usuário não encontrado ou senha incorreta.',
                        intent: 'danger',
                        icon: 'warning-sign',
                    } );
                }
            } catch ( error ) {
                console.error( error );
                setToast( {
                    message: 'Erro ao enviar dados.',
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
        <H1>Login</H1>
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
                <InputPassword name='password' autocomplete='current-password' placeholder='Aa12!@' className="form rounded-md w-100" />
                { errors?.password?._errors?.map( error => (
                    <p key={ error } className='text-right text-sm text-red-700 p-0'>{ error }</p>
                ) ) }
            </div >


            <div className='flex flex-row w-100 gap-2 p-2'>

                {/* <Button
                    type="button"
                    className="btn"
                    onClick={ () => signIn( 'email' ) }
                >Esqueci a senha</Button> */}

                <Button
                    type="submit"
                    intent='primary'
                    className="btn"
                >Enviar</Button>

                <Button
                    type="reset"
                    intent='danger'
                    onClick={ () => setErrors( undefined ) }
                    className="btn"
                >Limpar</Button>

            </div>
        </form >

    </>
}

export default Login
