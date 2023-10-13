import api from "@/lib/axios"
import { useSession } from "next-auth/react"
import Router from 'next/router'

const Login = () => {
    const { data: session } = useSession()
    if ( session?.user ) {
        return window.location.href = '/cadastro'
    }

    const handleSubmit = async ( e: React.FormEvent<HTMLFormElement> ) => {
        e.preventDefault()

        // TODO: validações

        const formData = new FormData( e.target as HTMLFormElement )
        const data = Object.fromEntries( formData )
        delete data.repeat_password
        const fetchUser = await fetch( '/users', {
            headers: { "Content-Type": "application/json; charset=UTF-8" },
            method: 'POST',
            body: JSON.stringify( data )
        } )
        const user = await fetchUser.json()
        console.log( user )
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

    return (
        <main className='mx-auto min-w-[320px] max-w-[600px] w-[80vw]'>
            <h1>Login</h1>
            <form
                onSubmit={ ( e ) => handleSubmit( e ) }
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
                }
                <div>
                    <button type="submit" className="form-input px-4 py-2 rounded-md font-bold bg-teal-100 hover:bg-green-400 hover:text-white m-2">Enviar</button>
                    <button type="reset" className="form-input px-4 py-2 rounded-md font-bold bg-teal-100 hover:bg-orange-400 hover:text-white m-2">Limpar</button>
                </div>

            </form >
        </main>
    )
}

export default Login
