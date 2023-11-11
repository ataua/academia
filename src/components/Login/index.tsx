import { useState } from "react"
import { signIn } from "next-auth/react"

import { useUser } from "@/context/UserContext"
import { IUser } from "@/types/models"
import { LoginSchema } from "@/schemas/models.zod"
import { ZodFormattedError } from "zod"

const Login = () => {
    const { user, setUser } = useUser()
    const [ errors, setErrors ] = useState<ZodFormattedError<{ email: string; password?: string | undefined; }, string>>()

    const handleSubmit = async ( e: React.FormEvent<HTMLFormElement> ) => {
        e.preventDefault()
        const formData = new FormData( e.target as HTMLFormElement )
        const data = Object.fromEntries( formData )
        const validation = LoginSchema.safeParse( data )
        if ( validation.success ) {
            console.log( validation.data );
            setErrors( undefined )
            await signIn( 'credentials', { redirect: false, ...data } )
            await fetch( `${ process.env.NEXT_PUBLIC_API_URL }/users/email`, {
                method: 'POST',
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify( { email: data.email, password: data.password } )
            } )
                .then( data => data.json() )
                .then( userData => {
                    setUser( userData as unknown as IUser )
                } )
        } else {
            console.log( validation?.error?.format() );
            setErrors( validation?.error?.format() )
        }
    }

    const inputs = {
        email: {
            title: 'e-mail',
            type: 'text',
            placeholder: 'meu.email@exemplo.com',
            autocomplete: 'email'
        },
        password: {
            title: 'senha',
            type: 'password',
            placeholder: '123456',
            autocomplete: 'password'
        },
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
                { /* @ts-ignore */ }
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
