'use client'

import { useState } from "react"
import { signIn } from "next-auth/react"
import { LoginSchema } from "@/(schemas)/models.zod"
import { ZodFormattedError } from "zod"
import { danger, useToaster } from "@/(context)/toasterctx"
import { Button, Dialog, H1, AnchorButton, Section } from "@blueprintjs/core"
import InputPassword from "../InputPassword"
import { IoLogoWhatsapp as IoLogoWhatsapp5 } from "react-icons/io5"
import { IoLogoWhatsapp } from "react-icons/io"

const Login = () => {
    const { setToast } = useToaster()
    const [ errors, setErrors ] = useState<ZodFormattedError<{ email: string; password?: string | undefined; }, string>>()
    const [ showPopup, setShowPopup ] = useState( false )
    const [ userEmail, setUserEmail ] = useState( '' )

    const changePasswordMessage = ( host: 'app' | 'web' ) => {
        const message = encodeURIComponent( `Olá.\nVocê pode gerar uma nova senha para acesso ao site Agendamento Academias?\nSeguem meus dados:\nE-mail: ${ userEmail }\nObrigado.` )
        return host === 'app'
            ? `https://wa.me/${ process.env.NEXT_PUBLIC_WHATS_PHONE }?text=` + message
            : `https://web.whatsapp.com/send?phone=${ process.env.NEXT_PUBLIC_WHATS_PHONE }&text=` + message
    }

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
                    setToast( danger( 'Usuário não encontrado ou senha incorreta.' ) );
                }
            } catch ( error ) {
                console.error( error );
                setToast( danger( 'Erro ao enviar dados.' ) );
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
                <InputPassword name='password' autoComplete='current-password' placeholder='Aa12!@' className="form rounded-md w-100" />
                { errors?.password?._errors?.map( error => (
                    <p key={ error } className='text-right text-sm text-red-700 p-0'>{ error }</p>
                ) ) }
            </div >


            <div className='flex flex-row w-100 gap-2 pt-2'>

                <Button
                    type="button"
                    intent='warning'
                    className="btn"
                    onClick={ () => setShowPopup( true ) }
                // onClick={ () => signIn( 'email' ) }
                >Esqueci a senha</Button>

                <Button
                    type="reset"
                    intent='danger'
                    onClick={ () => setErrors( undefined ) }
                    className="btn ml-auto"
                >Limpar</Button>

                <Button
                    type="submit"
                    intent='primary'
                    className="btn"
                >Enviar</Button>

            </div>
        </form >

        <Dialog
            isOpen={ showPopup }
            className='w-full h-full max-w-[520px] max-h-[600px] rounded'
            onClose={ () => setShowPopup( false ) }
        >
            <Section
                title="Esqueci minha senha"
            >
                <div className="rounded m-4">
                    <p>Se você esqueceu sua senha, insira seu endereço de e-mail e solicite uma nova pelo whatsapp.</p>
                    <input
                        type="email"
                        autoComplete="email"
                        placeholder="meu@email.com"
                        value={ userEmail }
                        onChange={ ( e ) => setUserEmail( e.target.value ) }
                        className="form rounded-md w-100"
                    />
                    <div
                        className="flex flex-row w-fit gap-2 pt-2 ml-auto"
                    >
                        <AnchorButton
                            icon={ <IoLogoWhatsapp5 size={ 26 } className='text-lime-700' /> }
                            text='App'
                            href={ changePasswordMessage( 'app' ) }
                            target='_blank'
                            className="btn rounded-full flex text-lime-700"
                        />
                        <AnchorButton
                            icon={ <IoLogoWhatsapp size={ 26 } className='text-lime-700' /> }
                            text='Web'
                            href={ changePasswordMessage( 'web' ) }
                            target='_blank'
                            className="btn rounded-full flex text-lime-700"
                        />
                    </div>
                </div>
            </Section>

        </Dialog >

    </>
}

export default Login
