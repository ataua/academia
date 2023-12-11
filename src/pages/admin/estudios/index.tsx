import {
    Button,
    Card,
    Section,
    SectionCard,
    H3,
    TextArea,
    Dialog
} from "@blueprintjs/core";
import WithAuth from "@/(components)/WithAuth";
import { GetServerSideProps } from "next"
import { FormEvent, useState, useEffect, useRef } from "react"
import { useToaster } from "@/(context)/toasterctx";
import { NewStudioSchema } from "@/(schemas)/models.zod";
import { ZodFormattedError } from "zod";
import { IFullRoom, IFullStudio, IFullUser } from "@/(types)/models";
import ReactInputMask from "react-input-mask";
import axios from "axios";
import ImageForm from "@/(components)/ImageForm";
import Link from "next/link";
import api from "@/(lib)/axios";

export const getServerSideProps = ( async ( context ) => {
    const adminListReq = await api.server( context ).get( `/users` )
    const studiosReq = await api.server( context ).get( `/studios` )
    const [ adminListRes, studiosRes ] = await axios.all( [ adminListReq, studiosReq ] )
    const adminList = adminListRes.data.filter( ( user: IFullUser ) => user.role === 'admin' )
    const studios = studiosRes.data as IFullStudio[]
    return { props: { studios, adminList } }
} ) satisfies GetServerSideProps<{ studios: IFullStudio[], adminList: IFullUser[] }>

interface IError {
    name: string[];
    address: string[];
    phone: string[];
    email: string[];
    website: string[];
    description: string[];
    adminId: string[];
}

const AdminStudioComponent = (
    { studios, adminList }: { studios: IFullStudio[], adminList: IFullUser[] }
) => {
    const { setToast } = useToaster()
    const [ studiosList, setStudiosList ] = useState<IFullStudio[]>( studios )
    const [ errors, setErrors ] = useState<ZodFormattedError<IError, string>>()
    const [ studioAdmin, setStudioAdmin ] = useState<IFullUser>()
    const [ studioAdminPopupData, setStudioAdminPopupData ] = useState( { open: false, id: '', name: '' } )
    const [ roomPopupData, setRoomPopupData ] = useState<{ open: boolean, rooms: IFullRoom[] | undefined }>( { open: false, rooms: undefined } )
    const [ imageId, setImageId ] = useState<number | undefined>( undefined )
    const [ studioPopupData, setStudioPopupData ] = useState<{ open: boolean, studio: IFullStudio | undefined }>( { open: false, studio: undefined } )

    const handleSubmit = ( e: FormEvent<HTMLFormElement> ) => {
        e.preventDefault()
        const formData = new FormData( e.target as HTMLFormElement )
        if ( imageId ) {
            formData.append( 'imageId', imageId.toString() )
        }
        const studioData = Object.fromEntries( formData )
        const validation = NewStudioSchema.safeParse( studioData )
        if ( validation.success ) {
            setErrors( undefined )
            api.client.post(
                `/studios`,
                studioData
            )
                .then( ( { data } ) => {
                    if ( data.id ) {
                        setStudiosList( [ ...studiosList, data ] )
                        setToast( {
                            message: 'Estúdio criado com sucesso.',
                            intent: 'success',
                            icon: 'tick',
                            key: Date.now()
                        } );
                        ( e.target as HTMLFormElement ).reset();
                    } else {
                        setToast( {
                            message: 'Erro ao criar estúdio.',
                            intent: 'danger',
                            icon: 'cross',
                            key: Date.now()
                        } );
                    }
                } )
                .catch( error => {
                    console.log( error )
                    setToast( {
                        message: 'Erro ao criar estúdio.',
                        intent: 'danger',
                        icon: 'cross',
                        key: Date.now()
                    } )
                } )
        } else {
            console.log( validation )

            console.log( validation.error )
            setErrors( validation?.error?.format() )
        }
    }

    const handleEditStudio = () => {

        setStudioPopupData( { open: false, studio: undefined } )
    }


    return (
        <>
            <h1>Gerenciamento de Estúdios</h1>

            <Section title="Inserir Novo Estúdio" className='mb-4' collapsible>

                <SectionCard padded={ true }
                    className='flex flex-col p-4 m-4 gap-2 rounded-md border border-gray-300 bp5-elevation-2'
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
                    className='flex flex-col p-4 m-4 gap-2 rounded-md border border-gray-300 bp5-elevation-2'
                >
                    <form onSubmit={ handleSubmit }
                        onChange={ () => { setErrors( undefined ) } }
                        className='flex flex-col gap-2'
                    >
                        <label
                            className='w-full flex flex-row gap-6'
                        >
                            <span className='min-w-[150px]'>Nome</span>
                            <input name='name'
                                placeholder="Nome"
                                className='w-full'
                            />
                        </label>
                        { errors?.name?._errors?.map( error => (
                            <p key={ error } className='text-right text-sm text-red-700 p-0'>{ error }</p>
                        ) ) }


                        <label
                            className='w-full flex flex-row gap-6'
                        >
                            <span className='min-w-[150px]'>Endereço</span>
                            <input name='address'
                                placeholder="Endereço"
                                className='w-full'
                            />
                        </label>
                        { errors?.address?._errors?.map( error => (
                            <p key={ error } className='text-right text-sm text-red-700 p-0'>{ error }</p>
                        ) ) }

                        <label
                            className='w-full flex flex-row gap-6'
                        >
                            <span className='min-w-[150px]'>Telefone</span>
                            <ReactInputMask type='tel' mask="(99) 99999-9999" name='phone' placeholder="(41) 00000-0000" />
                        </label>
                        { errors?.address?._errors?.map( error => (
                            <p key={ error } className='text-right text-sm text-red-700 p-0'>{ error }</p>
                        ) ) }

                        <label
                            className='w-full flex flex-row gap-6'
                        >
                            <span className='min-w-[150px]'>E-mail</span>
                            <input id="email" name='email'
                                placeholder="exemplo@email.com"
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
                                value={ studioAdmin?.id }
                            />
                            <span className='min-w-[150px]'>Responsável</span>
                            <Button
                                text={ `${ studioAdmin ? 'Aterar ' : 'Adicionar ' } Responsável` }
                                type="button"
                                onClick={ () => setStudioAdminPopupData( ( data ) => ( { ...data, open: true } ) ) }
                                intent='primary'
                                className='btn'
                            />
                            { studioAdmin && <span>{ studioAdmin.name } { studioAdmin.lastName }</span> }
                            { errors?.adminId?._errors?.map( error => (
                                <p key={ error } className='text-right text-sm text-red-700 p-0'>{ error }</p>
                            ) ) }
                        </div>

                        <label
                            className='w-full flex flex-row gap-6'
                        >
                            <span className='min-w-[150px]'>Descriçao</span>
                            <TextArea fill
                                name='description' id='description'
                                placeholder="Dados do estúdio"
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

            <Section title="Estúdios" collapsible>
                <SectionCard padded={ true } className="w-full">
                    <div className='w-full flex flex-col gap-2'>
                        { studiosList
                            ? studiosList.map( ( studio: IFullStudio ) => (
                                <Card
                                    key={ studio.id }
                                    elevation={ 2 }
                                    className="w-full flex flex-col gap-2"
                                >
                                    <H3>{ studio.name }</H3>
                                    <div className='w-full flex flex-col sm:flex-row sm:justify-between gap-4'>
                                        <div className="flex flex-col basis-1/3">
                                            <div className="text-gray-500 text-ellipsis">
                                                { studio.phone }
                                            </div>
                                            <div className="text-gray-500 text-ellipsis">
                                                <Link href={ `mailto: ${ studio.email }` } target="_blank">
                                                    { studio.email }
                                                </Link>
                                            </div>
                                            <div className="text-gray-500 text-ellipsis">
                                                <Link href="{ website }" target="_blank">
                                                    { studio.website }
                                                </Link>
                                            </div>
                                            <div className="text-gray-500 text-ellipsis">
                                                { studio.address }
                                            </div>
                                        </div>
                                        <div className="flex flex-col text-left grow">
                                            <div className="text-gray-500">
                                                { studio.description }
                                            </div>
                                            <div className="text-gray-500">
                                                { studio.adminId }
                                            </div>
                                        </div>
                                        <div className="flex flex-col text-left gap-4">
                                            <Button
                                                text="Editar"
                                                intent="primary"
                                                className='btn'
                                                onClick={
                                                    () => { setStudioPopupData( { open: true, studio } ) }
                                                }
                                            />
                                            <Button
                                                text="Salas"
                                                intent="success"
                                                className='btn'
                                                onClick={
                                                    () => setRoomPopupData( { open: true, rooms: studio.rooms } )
                                                }
                                            />
                                        </div>
                                    </div>
                                    <div className='flex'>
                                        { studio.rooms?.map( room => (
                                            <div key={ room.id }>
                                                { room.name }
                                            </div>
                                        ) ) }
                                    </div>
                                </Card>
                            ) )
                            : <Card>Não há estúdios cadastrados.</Card>
                        }
                    </div>
                </SectionCard>

                <Dialog
                    title="Alterar Estúdio"
                    onClose={ () => {
                        setStudioPopupData( { open: false, studio: undefined } )
                    } }
                    isOpen={ studioPopupData.open }
                >
                    < Button
                        key={ studioPopupData?.studio?.id }
                        text={ studioPopupData?.studio?.name }
                        onClick={ handleEditStudio }
                    />
                </Dialog>

                <Dialog
                    title="Salas"
                    onClose={ () => {
                        setStudioPopupData( { open: false, studio: undefined } )
                    } }
                    isOpen={ studioPopupData.open }
                >
                    < Button
                        key={ studioPopupData?.studio?.id }
                        text={ studioPopupData?.studio?.name }
                        onClick={ () => {
                            setStudioPopupData( { open: false, studio: undefined } )
                        } }
                    />
                </Dialog>
            </Section >
        </>
    )
}

const AdminStudio = ( { studios, adminList }: { studios: IFullStudio[], adminList: IFullUser[] } ) => (
    <WithAuth role='admin'>
        <AdminStudioComponent studios={ studios } adminList={ adminList } />
    </WithAuth>
)

export default AdminStudio
