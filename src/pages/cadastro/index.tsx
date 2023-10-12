'use client'
import useSWR from 'swr'
import api from "@/lib/axios";
import { useSession } from "next-auth/react"
import { useState } from "react";
import { useUser } from "@/context/UserContext";

const Cadastro = () => {
    const { data: session } = useSession()
    const [ profileImage, setProfileImage ] = useState()
    const { user, setUser } = useUser()
    const handleChange = ( e: any ) => { setProfileImage( e.target.files[ 0 ] ) }

    const handleSubmit = ( e: React.FormEvent<HTMLFormElement> ) => {
        e.preventDefault()
        const formData = new FormData( e.target as HTMLFormElement )
        console.log( 'before: ', formData )
        if ( profileImage ) {
            formData.append( 'image', profileImage )
        }
        console.log( 'after: ', formData )
        const userData = Object.fromEntries( formData )
        console.log( userData )
        // TODO: validações -- usar PATCH para atualizar os dados
    }

    const inputs: { [ key: string ]: { [ k: string ]: string } } = {
        name: {
            type: 'text',
            title: 'nome',
            placeholder: 'Nome',

        },
        lastName: {
            type: 'text',
            title: 'sobrenome',
            placeholder: 'Sobrenome',
        },
        email: {
            type: 'email',
            title: 'e-mail',
            placeholder: 'E-mail',
        },
        whatsapp: {
            type: 'text',
            title: 'whatsapp',
            placeholder: 'Fone / WhatsApp',
            // TODO: máscara
        },
        password: {
            type: 'password',
            title: 'senha',
            subtitle: '*somente se quiser alterar a senha atual',
            placeholder: '123456',
        },
        password_confirmation: {
            type: 'password',
            title: 'confirme a senha',
            placeholder: '******',
        },
        description: {
            type: 'textarea',
            title: 'descrição',
            placeholder: 'Sobre mim',
        },
    }

    return (
        < main className='mx-auto min-w-[320px] max-w-[600px] w-[80vw]' >
            <h1>Cadastro</h1>
            <h2>Bem-vindo (a), { session?.user?.name?.toLocaleUpperCase() }</h2>
            <p>{ user?.name }</p>
            <form
                encType="multipart/form-data"
                onSubmit={ ( e ) => handleSubmit( e ) }
                className='my-2 mx-auto min-w-[320px] max-w-[600px] w-[80vw] flex flex-col content-stretch gap-2'
            >
                { Object.entries( inputs as Record<string, any> ).map( ( [ key, value ] ) => (
                    <div key={ key } className='mx-auto min-w-[320px] max-w-[600px] w-[80vw] flex flex-col content-stretch'>
                        <label className='capitalize block pt-2 w-100' htmlFor={ key }>
                            { value.title } { value.subtitle && <span className='text-red-600 text-sm'>{ value.subtitle }</span> }
                        </label>
                        { value.type === 'textarea' ? (
                            <textarea
                                name={ key }
                                cols={ 30 }
                                rows={ 10 }
                                // @ts-ignore
                                defaultValue={ user[ key ] }
                                placeholder={ value.placeholder }
                                className="form-textarea rounded-md w-100"
                            ></textarea>
                        ) : (
                            <input
                                name={ key }
                                type={ value.type }
                                // @ts-ignore
                                defaultValue={ user[ key ] }
                                autoComplete={ key } placeholder={ value.placeholder } className="form rounded-md w-100"
                            />
                        ) }
                    </div >
                ) ) }

                <div className='mx-auto min-w-[320px] max-w-[600px] w-[80vw] flex flex-col content-stretch'>
                    <label className='capitalize block pt-2 w-100' htmlFor='profileImage'>
                        Imagem de perfil
                    </label>
                    <input name='profileImage' type="file" onChange={ handleChange } className="form rounded-md w-100" />
                </div>

                <div>
                    <button type="submit" className="form-input px-4 py-2 rounded-md font-bold bg-teal-100 hover:bg-green-400 hover:text-white m-2">Enviar</button>
                    <button type="reset" className="form-input px-4 py-2 rounded-md font-bold bg-teal-100 hover:bg-orange-400 hover:text-white m-2">Limpar</button>
                </div>
            </form >
        </main >
    )
}

export default Cadastro
