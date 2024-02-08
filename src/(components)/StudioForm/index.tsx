import { Button, Dialog, Section, SectionCard, TextArea } from "@blueprintjs/core";
import ImageForm from "../ImageForm";
import { FormEvent, useState } from "react";
import { ZodFormattedError } from "zod";
import ReactInputMask from "react-input-mask";
import { IFullStudio, IFullUser, IStudio } from "@/(types)/models";
import { GetServerSideProps } from "next";
import api from "@/(lib)/axios";

interface IError {
    name: string[];
    address: string[];
    phone: string[];
    email: string[];
    website: string[];
    description: string[];
    adminId: string[];
}

const StudioForm = ( {
    title = undefined,
    schema,
    handleApiRequest,
    adminList,
    studioData = undefined,
    admin = undefined
}: {
    title?: string;
    schema: Zod.Schema<IStudio>;
    handleApiRequest: ( studioData: IStudio ) => Promise<boolean>;
    adminList: IFullUser[];
    studioData?: IFullStudio;
    admin?: IFullUser;
} ) => {
    const [ errors, setErrors ] = useState<ZodFormattedError<IError, string>>()
    const [ imageId, setImageId ] = useState<number | undefined>( undefined )
    const [ studioAdmin, setStudioAdmin ] = useState<IFullUser | undefined>( admin )
    const [ studioAdminPopupData, setStudioAdminPopupData ] = useState( { open: false, id: '', name: '' } )

    const handleSubmit = ( e: FormEvent<HTMLFormElement> ) => {
        e.preventDefault()
        const formData = new FormData( e.target as HTMLFormElement )
        if ( imageId && imageId !== studioData?.imageId ) {
            formData.append( 'imageId', imageId.toString() )
        }
        const studioInfo = Object.fromEntries( formData )
        const validation = schema.safeParse( studioInfo )
        if ( validation.success ) {
            setErrors( undefined )
            handleApiRequest( studioInfo as unknown as IStudio )
                .then( res => {
                    if ( res ) {
                        ( e.target as HTMLFormElement ).reset();
                        setImageId( undefined );
                    }
                } )
        } else {
            console.log( validation.error )
            setErrors( validation?.error?.format() )
        }
    }

    return (
        <Section title={ title } className='rounded-md' collapsible>

            <SectionCard padded={ true }
                className='flex flex-col p-4 m-4 gap-2 rounded-md border border-gray-300 bp5-elevation-2 bg-[#def]'
            >

                <ImageForm
                    label='Imagem'
                    title='Imagem do Estúdio'
                    show={ true }
                    width={ 800 }
                    height={ 600 }
                    setImageId={ setImageId }
                />
            </SectionCard>

            <SectionCard padded={ true }
                className='flex flex-col p-4 m-4 gap-2 rounded-md border border-gray-300 bp5-elevation-2 bg-[#def]'
            >
                <form onSubmit={ handleSubmit }
                    onChange={ () => { setErrors( undefined ) } }
                    className='flex flex-col gap-2'
                >
                    <label
                        className='w-full flex flex-row gap-6'
                    >
                        <h5 className='min-w-[90px]'>Nome</h5>
                        <input name='name'
                            placeholder="Nome"
                            defaultValue={ studioData?.name }
                            className='w-full'
                        />
                    </label>
                    { errors?.name?._errors?.map( error => (
                        <p key={ error } className='text-right text-sm text-red-700 p-0'>{ error }</p>
                    ) ) }


                    <label
                        className='w-full flex flex-row gap-6'
                    >
                        <h5 className='min-w-[90px]'>Endereço</h5>
                        <input name='address'
                            placeholder="Endereço"
                            defaultValue={ studioData?.address }
                            className='w-full'
                        />
                    </label>
                    { errors?.address?._errors?.map( error => (
                        <p key={ error } className='text-right text-sm text-red-700 p-0'>{ error }</p>
                    ) ) }

                    <label
                        className='w-full flex flex-row gap-6'
                    >
                        <h5 className='min-w-[90px]'>Telefone</h5>
                        <ReactInputMask
                            type='tel'
                            mask="(99) 99999-9999"
                            name='phone'
                            placeholder="(41) 00000-0000"
                            defaultValue={ studioData?.phone }
                        />
                    </label>
                    { errors?.address?._errors?.map( error => (
                        <p key={ error } className='text-right text-sm text-red-700 p-0'>{ error }</p>
                    ) ) }

                    <label
                        className='w-full flex flex-row gap-6'
                    >
                        <h5 className='min-w-[90px]'>E-mail</h5>
                        <input
                            id="email"
                            name='email'
                            placeholder="exemplo@email.com"
                            defaultValue={ studioData?.email }
                            className='w-full'
                        />
                    </label>
                    { errors?.email?._errors?.map( error => (
                        <p key={ error } className='text-right text-sm text-red-700 p-0'>{ error }</p>
                    ) ) }

                    <div
                        className='w-full flex flex-row gap-6'
                    >
                        <input
                            hidden
                            type="text"
                            name="adminId"
                            defaultValue={ studioAdmin?.id }
                        />
                        <h5 className='min-w-[90px] h-fit my-auto'>Responsável</h5>
                        { studioAdmin && <span className='font-bold text-b1 text-xl'>{ studioAdmin.name } { studioAdmin.lastName }</span> }
                        { errors?.adminId?._errors?.map( error => (
                            <p key={ error } className='text-right text-sm text-red-700 p-0'>{ error }</p>
                        ) ) }
                        <Button
                            text={ studioAdmin ? 'Aterar ' : 'Adicionar ' }
                            type="button"
                            onClick={ () => setStudioAdminPopupData( ( data ) => ( { ...data, open: true } ) ) }
                            intent='primary'
                            className='btn'
                        />
                    </div>

                    <label
                        className='w-full flex flex-row gap-6'
                    >
                        <h5 className='min-w-[90px]'>Descriçao</h5>
                        <TextArea fill
                            name='description' id='description'
                            placeholder="Dados do estúdio"
                            defaultValue={ studioData?.description }
                        />
                    </label>
                    <div className='flex'>
                        <Button
                            className='btn ml-[auto]'
                            text="Limpar"
                            type="reset"
                            intent='danger'
                            onClick={ () => setErrors( undefined ) }
                        />
                        <Button
                            className='btn ml-4'
                            text="Confirmar"
                            type="submit"
                            intent='primary'
                        />
                    </div>
                </form>

            </SectionCard>

            <Dialog
                title="Selecionar responsável"
                onClose={ () => setStudioAdminPopupData( ( data ) => ( {
                    ...data,
                    open: false,
                } ) ) }
                isOpen={ studioAdminPopupData.open }
            >
                <div className='flex flex-col p-2 gap-2'>
                    { adminList?.map( admin => <Button
                        key={ admin.id }
                        text={ admin.name + ' ' + admin.lastName }
                        className='btn w-full'
                        intent='success'
                        onClick={ () => {
                            setStudioAdmin( admin );
                            setStudioAdminPopupData( ( data ) => ( { ...data, open: false } ) )
                        } }
                    /> ) }
                </div>
            </Dialog>

        </Section >
    )
}

export default StudioForm
