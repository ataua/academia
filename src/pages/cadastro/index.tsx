import { getUserByEmail } from "@/repositories/UserRepository";
import { IUser } from "@/types/models";
import { useSession } from "next-auth/react"
import { useCallback, useState } from "react";

const Cadastro = () => {
    const { data: session } = useSession()
    const [ user, setUser ] = useState<IUser | null>( null )

    useCallback( async () => {
        let userData = await getUserByEmail( session?.user?.email as string )
        setUser( userData )
    }, [ session?.user?.email ] )

    const handleSubmit = ( e: React.FormEvent<HTMLFormElement> ) => {
        e.preventDefault()
        const formData = new FormData( e.target as HTMLFormElement )
        const data = Object.fromEntries( formData )
        console.log( data )
        // TODO: validações -- usar PATCH para atualizar os dados
    }

    const inputs = {
        nome: {
            type: 'text',
            placeholder: 'Nome',
            ...( user?.name && { value: user?.name } ),
        },
        sobrenome: {
            type: 'text',
            placeholder: 'Sobrenome',
            ...( user?.lastName && { value: user?.lastName } ),
        },
        email: {
            type: 'text',
            placeholder: 'E-mail',
            ...( user?.email && { value: user?.email } ),
        },
        whatsapp: {
            type: 'text',
            placeholder: 'Fone / WhatsApp',
            ...( user?.whatsapp && { value: user?.whatsapp } ),
            // TODO: máscara
        },
        senha: {
            type: 'password',
            placeholder: '123456',
        },
        'confirme sua senha': {
            type: 'password',
            placeholder: '******',
        },
        descrição: {
            type: 'textarea',
            placeholder: 'Sobre mim',
            ...( user?.description && { value: user?.description } ),
        },
    }

    return (
        <main className='mx-auto min-w-[320px] max-w-[600px] w-[80vw]'>
            <h1>Cadastro</h1>
            <h2>Bem-vindo (a), { session?.user?.name }</h2>
            <form
                onSubmit={ ( e ) => handleSubmit( e ) }
                className='my-2 mx-auto min-w-[320px] max-w-[600px] w-[80vw] flex flex-col content-stretch gap-2'
            >
                { Object.entries( inputs ).map( ( [ key, value ] ) => (
                    <div key={ key } className='mx-auto min-w-[320px] max-w-[600px] w-[80vw] flex flex-col content-stretch'>
                        <label className='capitalize block pt-2 w-100' htmlFor={ key }>
                            { key }
                        </label>
                        {
                            value.type == 'textarea' ? (
                                <textarea name="key" cols={ 30 } rows={ 10 } placeholder={ value.placeholder } className="form-textarea rounded-md w-100" ></textarea>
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

export default Cadastro
