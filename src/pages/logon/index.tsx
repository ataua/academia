import { useSession } from "next-auth/react"
import Router from 'next/router'

const Logon = () => {
    const { data: session } = useSession()

    const handleSubmit = ( e: React.FormEvent<HTMLFormElement> ) => {
        e.preventDefault()
        const formData = new FormData( e.target as HTMLFormElement )
        const data = Object.fromEntries( formData )
        console.log( data )
        // TODO: validações
    }

    const inputs = {
        nome: {
            type: 'text',
            placeholder: 'Nome',
            ...(session?.user && {value: session?.user?.name})
        },
        sobrenome: {
            type: 'text',
            placeholder: 'Sobrenome'
        },
        email: {
            type: 'text',
            placeholder: 'E-mail'
        },
        whatsapp: {
            type: 'text',
            placeholder: 'Fone / WhatsApp'
            // TODO: máscara
        },
        senha: {
            type: 'password',
            placeholder: '123456'
        },
        'confirme sua senha': {
            type: 'password',
            placeholder: '******'
        },
        descrição: {
            type: 'textarea',
            placeholder: 'Sobre mim'
        },
    }

    return (
        <main className='mx-auto min-w-[320px] max-w-[600px] w-[80vw]'>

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

export default Logon
