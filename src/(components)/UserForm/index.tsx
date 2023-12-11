import { IUser } from '@/(types)/models';
import { Button } from '@blueprintjs/core';
import { useRef, useState } from 'react';
import InputMask from 'react-input-mask'
import { ZodFormattedError } from 'zod';

interface IProps {
    user: IUser;
    handleSubmit: ( e: React.FormEvent<HTMLFormElement> ) => void;
}

interface IError {
    name?: string[];
    lastName?: string[];
    email?: string[];
    whatsapp?: string[];
    password?: string[];
    password_confirmation?: string[];
    image?: string[];
}

const UserForm = ( { user, handleSubmit }: IProps ) => {
    const [ errors, setErrors ] = useState<ZodFormattedError<IError, string>>()
    const imageRef = useRef( null )

    return (
        <form
            onSubmit={ handleSubmit }
            className='my-2 mx-auto min-w-[320px] max-w-[600px] w-[80vw] flex flex-col content-stretch gap-2'
        >
            <div className='mx-auto min-w-[320px] max-w-[600px] w-[80vw] flex flex-col content-stretch'>
                <label
                    className='capitalize block pt-2 w-100'
                    htmlFor='name'
                >Nome</label>
                <input
                    name='name'
                    type='text'
                    autoComplete='name'
                    placeholder='Nome'
                    { ...( user?.name && { defaultValue: user?.name } ) }
                />
                { errors?.name?._errors?.map( error => (
                    <p key={ error } className='text-right text-sm text-red-700 p-0'>{ error }</p>
                ) ) }
            </div>

            <div className='mx-auto min-w-[320px] max-w-[600px] w-[80vw] flex flex-col content-stretch'>
                <label
                    className='capitalize block pt-2 w-100'
                    htmlFor='lastName'
                >Sobrenome</label>
                <input
                    name='lastName'
                    type='text'
                    autoComplete='lastName'
                    placeholder='Sobrenome'
                    { ...( user?.lastName && { defaultValue: user?.lastName } ) }
                />
                { errors?.lastName?._errors?.map( error => (
                    <p key={ error } className='text-right text-sm text-red-700 p-0'>{ error }</p>
                ) ) }
            </div>

            <div className='mx-auto min-w-[320px] max-w-[600px] w-[80vw] flex flex-col content-stretch'>
                <label
                    className='capitalize block pt-2 w-100'
                    htmlFor='email'
                >E-mail</label>
                <input
                    name='email'
                    type='email'
                    autoComplete='email'
                    placeholder='meu@email.example'
                    { ...( user?.email && { defaultValue: user?.email } ) }
                />
                { errors?.email?._errors?.map( error => (
                    <p key={ error } className='text-right text-sm text-red-700 p-0'>{ error }</p>
                ) ) }
            </div>

            <div className='mx-auto min-w-[320px] max-w-[600px] w-[80vw] flex flex-col content-stretch'>
                <label
                    className='capitalize block pt-2 w-100'
                    htmlFor='whatsapp'
                >WhatsApp</label>
                <InputMask
                    name='whatsapp'
                    type='text'
                    mask='(99) 99999-9999'
                    autoComplete='whatsapp'
                    placeholder='(00) 90000-0000'
                    { ...( user?.whatsapp && { defaultValue: user?.whatsapp } ) }
                />
                { errors?.whatsapp?._errors?.map( error => (
                    <p key={ error } className='text-right text-sm text-red-700 p-0'>{ error }</p>
                ) ) }
            </div>

            <div className='mx-auto min-w-[320px] max-w-[600px] w-[80vw] flex flex-col content-stretch'>
                <label
                    className='capitalize block pt-2 w-100'
                    htmlFor='password'
                >Senha</label>
                <input
                    name='password'
                    type='password'
                    autoComplete='password'
                    placeholder='Abc123#'
                />
                { errors?.password?._errors?.map( error => (
                    <p key={ error } className='text-right text-sm text-red-700 p-0'>{ error }</p>
                ) ) }
            </div>

            <div className='mx-auto min-w-[320px] max-w-[600px] w-[80vw] flex flex-col content-stretch'>
                <label
                    className='capitalize block pt-2 w-100'
                    htmlFor='password_confirmation'
                >Senha</label>
                <input
                    name='password_confirmation'
                    type='password'
                    autoComplete='password_confirmation'
                    placeholder='Abc123#'
                />
                { errors?.password_confirmation?._errors?.map( error => (
                    <p key={ error } className='text-right text-sm text-red-700 p-0'>{ error }</p>
                ) ) }
            </div>

            <div className='mx-auto min-w-[320px] max-w-[600px] w-[80vw] flex flex-col content-stretch'>
                <label className='capitalize block pt-2 w-100' htmlFor='description'>
                    Descrição
                </label>
                <textarea
                    name='description'
                    cols={ 30 }
                    rows={ 10 }
                    placeholder='Sobre mim'
                    { ...( user?.description && { defaultValue: user?.description } ) }
                ></textarea>
            </div>

            <div className='mx-auto min-w-[320px] max-w-[600px] w-[80vw] flex flex-col content-stretch'>
                <label className='capitalize block pt-2 w-100' htmlFor='image'>
                    Imagem de perfil
                </label>
                <input
                    name='image'
                    type="file"
                    ref={ imageRef }
                    className="form rounded-md w-100"
                    accept="image/*"
                />
                { errors?.image?._errors?.map( error => (
                    <p key={ error } className='text-right text-sm text-red-700 p-0'>{ error }</p>
                ) ) }
            </div>

            <div className='flex flex-row w-100 gap-2 p-2'>
                <Button type="submit"
                    intent='primary'
                    className="btn"
                >Enviar</Button>
                <Button type="reset"
                    intent='danger'
                    className="btn"
                >Limpar</Button>
            </div>

        </form >
    )
}

export default UserForm
