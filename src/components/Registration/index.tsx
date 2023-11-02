import { UserSchema } from '@/schemas/models.zod';
import { IUser } from '@/types/models';
import { useState } from 'react';
import { z } from 'zod';
import InputMask from 'react-input-mask'

interface IProps {
    user: IUser;
    handleSubmit: ( e: React.FormEvent<HTMLFormElement> ) => void
}

UserSchema.extend( {
    password_confirmation: z.string().optional()
} ).superRefine( ( { password, password_confirmation }, ctx ) => {
    if ( password != password_confirmation ) {
        ctx.addIssue( {
            code: 'custom',
            message: 'Confirmação de senha não confere.',
            path: [ 'password_confirmation' ]
        } )
    }
} )

const Registration = ( { user, handleSubmit }: IProps ) => {
    const [ errors, setErrors ] = useState( {} )

    const validate = ( e: React.FormEvent<HTMLFormElement> ) => {
        e.preventDefault()
        const formData = new FormData( e.target as HTMLFormElement )
        const userData = Object.fromEntries( formData )
        const validation = UserSchema.safeParse( userData )
        if ( validation.success ) {
            console.log( validation.data );
            setErrors( {} )
            // handleSubmit( e )
        } else {
            console.log( validation?.error?.format() );
            setErrors( validation?.error?.format() )
        }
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
            mask: '(99) 99999-9999'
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
        <form
            encType="multipart/form-data"
            onSubmit={ ( e ) => validate( e ) }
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
                            //@ts-ignore
                            { ...( user && { defaultValue: user[ key ] } ) }
                            placeholder={ value.placeholder }
                            className="form-textarea rounded-md w-100"
                        ></textarea>
                    ) : ( <>
                        <InputMask
                            name={ key }
                            { ...( value.mask && { mask: value.mask } ) }
                            type={ value.type }
                            //@ts-ignore
                            { ...( user && { defaultValue: user[ key ] } ) }
                            autoComplete={ key } placeholder={ value.placeholder } className="form rounded-md w-100"
                        />
                        { /* @ts-ignore */ }
                        { errors[ key ]?._errors?.map( error => (
                            <p key={ error } className='text-right text-sm text-red-700 p-0'>{ error }</p>
                        ) ) }
                    </>
                    ) }
                </div >
            ) ) }

            <div className='mx-auto min-w-[320px] max-w-[600px] w-[80vw] flex flex-col content-stretch'>
                <label className='capitalize block pt-2 w-100' htmlFor='image'>
                    Imagem de perfil
                </label>
                <input name='image' type="file"
                    className="form rounded-md w-100" />
            </div>

            <div className='flex flex-row w-100 gap-2 p-2'>
                <button type="submit"
                    className="btn"
                >Enviar</button>
                <button type="reset"
                    className="btn"
                >Limpar</button>
            </div>

        </form >
    )
}

export default Registration
