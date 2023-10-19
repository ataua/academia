
import Loading from "@/components/Loading"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { Suspense, useEffect } from "react"

const SignIn = () => {
    const { data: session } = useSession()
    const router = useRouter()

    useEffect( () => {
        if ( session?.user ) router.push( '/cadastro' )
    }, [ router, session ] )

    const handleSubmit = async ( e: React.FormEvent<HTMLFormElement> ) => {
        e.preventDefault()

        // TODO: validações

        const formData = new FormData( e.target as HTMLFormElement )
        const data = Object.fromEntries( formData )
        delete data.repeat_password
        console.log( data )
        // const fetchUser = await fetch( `${ env.API_URL }/users`, {
        //     method: 'POST',
        //     headers: { "Content-Type": "application/json; charset=UTF-8" },
        //     body: JSON.stringify( data )
        // } )
        // const user = await fetchUser.json()
        // console.log( user )
    }

    const inputs = {
        name: {
            title: 'nome',
            type: 'text',
            placeholder: 'Nome',
        },
        lastName: {
            title: 'sobrenome',
            type: 'text',
            placeholder: 'Sobrenome'
        },
        email: {
            title: 'e-mail',
            type: 'text',
            placeholder: 'meu.email@exemplo.com'
        },
        whatsapp: {
            title: 'fone / whatsapp',
            type: 'text',
            placeholder: 'Fone / WhatsApp'
            // TODO: máscara
        },
        password: {
            title: 'senha',
            type: 'password',
            placeholder: '123456'
        },
        'repeat_password': {
            title: 'repita a senha',
            type: 'password',
            placeholder: '******'
        },
        description: {
            title: 'descrição',
            type: 'textarea',
            placeholder: 'Sobre mim'
        },
    }

    return session?.user ? <Loading />
        : <Suspense fallback={ <Loading /> }>
            <h1>Novo usuário</h1>
            <p>Por favor, preencha seus dados para fazer um novo cadastro.</p>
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
        </Suspense>
}

export default SignIn
