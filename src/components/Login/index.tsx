'use client'

import { useUser } from "@/context/UserContext"
import { IUser } from "@/types/models"
import { signIn, useSession } from "next-auth/react"
import Link from "next/link"

const Login = () => {
    const { user, setUser } = useUser()

    const handleSubmit = async ( e: React.FormEvent<HTMLFormElement> ) => {
        e.preventDefault()

        // TODO: validações

        const formData = new FormData( e.target as HTMLFormElement )
        const data = Object.fromEntries( formData )
        await signIn( 'credentials', { redirect: false, ...data } )
        await fetch( `${ process.env.NEXT_PUBLIC_API_URL }/users/email/`, {
            method: 'POST',
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify( { email: data.email, password: data.password } )
        } )
            .then( data => data.json() )
            .then( userData => {
                setUser( userData as unknown as IUser )
            } )
    }

    const inputs = {
        email: {
            title: 'e-mail',
            type: 'text',
            placeholder: 'meu.email@exemplo.com'
        },
        password: {
            title: 'senha',
            type: 'password',
            placeholder: '123456'
        },
    }

    return <>

        <h1>Login</h1>
        <p>Novo usuário? Cadastre-se aqui: <Link href='/signin'
            className="form-input px-4 py-2 rounded-md font-bold bg-teal-100 hover:bg-orange-400 hover:text-white m-2">Cadastro</Link></p>
        <form
            onSubmit={ handleSubmit }
            className='my-2 mx-auto min-w-[320px] max-w-[600px] w-[80vw] flex flex-col content-stretch gap-2'
        >
            { Object.entries( inputs ).map( ( [ key, value ] ) => (
                <div key={ key } className='mx-auto min-w-[320px] max-w-[600px] w-[80vw] flex flex-col content-stretch'>
                    <label className='capitalize block pt-2 w-100' htmlFor={ key }>
                        { value.title }
                    </label>
                    {
                        value.type == 'textarea' ? (
                            <textarea name={ key } cols={ 30 } rows={ 10 } placeholder={ value.placeholder } className="form-textarea rounded-md w-100" ></textarea>
                        ) : (
                            <input name={ key } type={ value.type } autoComplete={ key } placeholder={ value.placeholder } className="form rounded-md w-100" />
                        )
                    }
                </div >
            ) )
                // TODO: botão "ESQUECI A SENHA"
            }
            <div>
                <button type="submit"
                    className="form-input px-4 py-2 rounded-md font-bold bg-teal-100 hover:bg-green-400 hover:text-white m-2"
                >Enviar</button>
                <button type="reset"
                    className="form-input px-4 py-2 rounded-md font-bold bg-teal-100 hover:bg-orange-400 hover:text-white m-2">Limpar</button>
                {/* <button
                    onClick={ () => signIn( 'google', {}, '/' ) }
                    className="form-input px-4 py-2 rounded-md font-bold bg-teal-100 hover:bg-orange-400 hover:text-white m-2"> Signin com Google </button> */}
            </div>
        </form >

    </>
}

export default Login
