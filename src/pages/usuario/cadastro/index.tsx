import UserForm from "@/(components)/UserForm";
import WithAuth from "@/(components)/WithAuth";
import { useUser } from "@/(context)/userctx";
import { NewUserSchema } from "@/(schemas)/models.zod";
import { useSession } from "next-auth/react";
import { useState } from 'react';
import InputMask from 'react-input-mask'
import { ZodFormattedError } from "zod";

interface IError {
    name?: string[];
    lastName?: string[];
    email?: string[];
    whatsapp?: string[];
    password?: string[];
    password_confirmation?: string[];
    image?: string[];
}

const Signin = () => {
    const { user, setUser } = useUser()
    const [ errors, setErrors ] = useState<ZodFormattedError<IError, string>>()
    const { data: session } = useSession()
    const [ username, setUsername ] = useState( '' )

    const handleChangeUserName = ( e: React.ChangeEvent<HTMLInputElement> ) => {
        e.preventDefault()
        setUsername( e.target.value.trim() )
    }

    const handleCreateUser = ( e: React.FormEvent<HTMLFormElement> ) => {
        e.preventDefault()
        const formData = new FormData( e.target as HTMLFormElement )
        const userData = Object.fromEntries( formData )

        const validation = NewUserSchema.safeParse( userData )
        if ( validation.success ) {
            setErrors( undefined )
            formData.delete( 'password_confirmation' )
            fetch( `${ process.env.NEXT_PUBLIC_API_URL }/users/`, {
                method: 'POST',
                body: formData
            } )
                .finally( () => console.log( 'Signin - ', session, user ) )
            // .catch(error => console.log(error))
        } else {
            setErrors( validation?.error?.format() )
        }
    }

    const handleUpdateUser = ( e: React.FormEvent<HTMLFormElement> ) => {
        e.preventDefault()
        const formData = new FormData( e.target as HTMLFormElement )
        const userData = Object.fromEntries( formData )
        // TODO: validações
        const validation = NewUserSchema.safeParse( userData )

        fetch( `${ process.env.NEXT_PUBLIC_API_URL }/users/${ user.id }/`, {
            method: 'PATCH',
            headers: { "Content-Type": "application/json; charset=UTF-8" },
            body: JSON.stringify( { ...user, ...userData } )
        } )
            .then( data => data.json() )
            .then( user => setUser( user ) )
    }

    return (
        <WithAuth role='user'>
            <h1>Cadastro</h1>
            <UserForm user={ user } handleSubmit={ user ? handleUpdateUser : handleCreateUser } />
        </WithAuth>
        // <form
        //     onSubmit={ user ? handleUpdateUser : handleCreateUser }
        //     className='my-2 mx-auto min-w-[320px] max-w-[600px] w-[80vw] flex flex-col content-stretch gap-2'
        // >
        //     <div className='mx-auto min-w-[320px] max-w-[600px] w-[80vw] flex flex-col content-stretch'>
        //         <label
        //             className='capitalize block pt-2 w-100'
        //             htmlFor='name'
        //         >Nome</label>
        //         <input
        //             name='name'
        //             type='text'
        //             autoComplete='name'
        //             placeholder='Nome'
        //             value={ username }
        //             onChange={ handleChangeUserName }
        //             { ...( user?.name && { defaultValue: user?.name } ) }
        //         />
        //         { errors?.name?._errors?.map( error => (
        //             <p key={ error } className='text-right text-sm text-red-700 p-0'>{ error }</p>
        //         ) ) }
        //     </div>

        //     <div className='mx-auto min-w-[320px] max-w-[600px] w-[80vw] flex flex-col content-stretch'>
        //         <label
        //             className='capitalize block pt-2 w-100'
        //             htmlFor='lastName'
        //         >Sobrenome</label>
        //         <input
        //             name='lastName'
        //             type='text'
        //             autoComplete='lastName'
        //             placeholder='Sobrenome'
        //             { ...( user?.lastName && { defaultValue: user?.lastName } ) }
        //         />
        //         { errors?.lastName?._errors?.map( error => (
        //             <p key={ error } className='text-right text-sm text-red-700 p-0'>{ error }</p>
        //         ) ) }
        //     </div>

        //     <div className='mx-auto min-w-[320px] max-w-[600px] w-[80vw] flex flex-col content-stretch'>
        //         <label
        //             className='capitalize block pt-2 w-100'
        //             htmlFor='email'
        //         >E-mail</label>
        //         <input
        //             name='email'
        //             type='email'
        //             autoComplete='email'
        //             placeholder='meu@email.example'
        //             { ...( user?.email && { defaultValue: user?.email } ) }
        //         />
        //         { errors?.email?._errors?.map( error => (
        //             <p key={ error } className='text-right text-sm text-red-700 p-0'>{ error }</p>
        //         ) ) }
        //     </div>

        //     <div className='mx-auto min-w-[320px] max-w-[600px] w-[80vw] flex flex-col content-stretch'>
        //         <label
        //             className='capitalize block pt-2 w-100'
        //             htmlFor='whatsapp'
        //         >WhatsApp</label>
        //         <InputMask
        //             name='whatsapp'
        //             type='text'
        //             mask='(99) 99999-9999'
        //             autoComplete='whatsapp'
        //             placeholder='(00) 90000-0000'
        //             { ...( user?.whatsapp && { defaultValue: user?.whatsapp } ) }
        //         />
        //         { errors?.whatsapp?._errors?.map( error => (
        //             <p key={ error } className='text-right text-sm text-red-700 p-0'>{ error }</p>
        //         ) ) }
        //     </div>

        //     <div className='mx-auto min-w-[320px] max-w-[600px] w-[80vw] flex flex-col content-stretch'>
        //         <label
        //             className='capitalize block pt-2 w-100'
        //             htmlFor='password'
        //         >Senha</label>
        //         <input
        //             name='password'
        //             type='password'
        //             autoComplete='password'
        //             placeholder='Abc123#'
        //         />
        //         { errors?.password?._errors?.map( error => (
        //             <p key={ error } className='text-right text-sm text-red-700 p-0'>{ error }</p>
        //         ) ) }
        //     </div>

        //     <div className='mx-auto min-w-[320px] max-w-[600px] w-[80vw] flex flex-col content-stretch'>
        //         <label
        //             className='capitalize block pt-2 w-100'
        //             htmlFor='password_confirmation'
        //         >Senha</label>
        //         <input
        //             name='password_confirmation'
        //             type='password'
        //             autoComplete='password_confirmation'
        //             placeholder='Abc123#'
        //         />
        //         { errors?.password_confirmation?._errors?.map( error => (
        //             <p key={ error } className='text-right text-sm text-red-700 p-0'>{ error }</p>
        //         ) ) }
        //     </div>

        //     <div className='mx-auto min-w-[320px] max-w-[600px] w-[80vw] flex flex-col content-stretch'>
        //         <label className='capitalize block pt-2 w-100' htmlFor='description'>
        //             Descrição
        //         </label>
        //         <textarea
        //             name='description'
        //             cols={ 30 }
        //             rows={ 10 }
        //             placeholder='Sobre mim'
        //             { ...( user?.description && { defaultValue: user?.description } ) }
        //         ></textarea>
        //     </div>

        //     <div className='mx-auto min-w-[320px] max-w-[600px] w-[80vw] flex flex-col content-stretch'>
        //         <label className='capitalize block pt-2 w-100' htmlFor='image'>
        //             Imagem de perfil
        //         </label>
        //         <input
        //             name='image'
        //             type="file"
        //             className="form rounded-md w-100"
        //             accept="image/*"
        //         />
        //         { errors?.image?._errors?.map( error => (
        //             <p key={ error } className='text-right text-sm text-red-700 p-0'>{ error }</p>
        //         ) ) }
        //     </div>

        //     <div className='flex flex-row w-100 gap-2 p-2'>
        //         <button type="submit"
        //             className="btn"
        //         >Enviar</button>
        //         <button type="reset"
        //             className="btn"
        //         >Limpar</button>
        //     </div>

        // </form >
    )
}

export default Signin
