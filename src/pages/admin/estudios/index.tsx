import {
    Button,
    Card,
    Section,
    SectionCard,
    H3,
    TextArea,
    Dialog,
    Divider,
    H1
} from "@blueprintjs/core";
import WithAuth from "@/(components)/WithAuth";
import { GetServerSideProps } from "next"
import { useState } from "react"
import { useToaster } from "@/(context)/toasterctx";
import { NewStudioSchema } from "@/(schemas)/models.zod";
import { ZodFormattedError } from "zod";
import { IFullRoom, IFullStudio, IFullUser, IRoom, IStudio } from "@/(types)/models";
import ReactInputMask from "react-input-mask";
import axios from "axios";
import ImageForm from "@/(components)/ImageForm";
import Link from "next/link";
import api from "@/(lib)/axios";
import StudioForm from "@/(components)/StudioForm";
import RoomForm from "@/(components)/RoomForm";
import { FaPhoneAlt } from "react-icons/fa";
import { MdOutlineAlternateEmail } from "react-icons/md";
import { ImHome } from "react-icons/im";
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
    const [ studioList, setStudioList ] = useState<IFullStudio[]>( studios )
    const [ studioPopupData, setStudioPopupData ] = useState<{ open: boolean, studio: IFullStudio | undefined }>( { open: false, studio: undefined } )

    const createStudio = ( studioData: IStudio ) => {
        const res = api.client.post(
            `/studios`,
            studioData
        )
            .then( ( { data } ) => {
                if ( data.id ) {
                    setStudioList( [ ...studioList, data ] )
                    setToast( {
                        message: 'Estúdio criado com sucesso.',
                        intent: 'success',
                        icon: 'tick',
                        key: Date.now()
                    } );
                    return true
                } else {
                    setToast( {
                        message: 'Erro ao criar estúdio.',
                        intent: 'danger',
                        icon: 'cross',
                        key: Date.now()
                    } );
                    return false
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
                return false
            } )
        return res
    }

    const updateStudio = ( studioData: IStudio ) => {
        const res = api.client.patch(
            `/studios/${ studioData.id }`,
        )
            .then( ( { data } ) => {
                if ( data.id ) {
                    setStudioList( [ ...studioList, data ] )
                    setToast( {
                        message: 'Estúdio atualizado.',
                        intent: 'success',
                        icon: 'tick',
                        key: Date.now()
                    } );
                    setStudioPopupData( { open: false, studio: undefined } )
                    return true
                } else {
                    setToast( {
                        message: 'Erro ao atualizar estúdio.',
                        intent: 'danger',
                        icon: 'cross',
                        key: Date.now()
                    } );
                    return false
                }
            } )
            .catch( error => {
                console.log( error )
                setToast( {
                    message: 'Erro ao atualizar estúdio.',
                    intent: 'danger',
                    icon: 'cross',
                    key: Date.now()
                } )
                return false
            } )
        return res
    }

    return (
        <>
            <H1>Gerenciamento de Estúdios</H1>

            <StudioForm
                title="Novo Estúdio"
                schema={ NewStudioSchema }
                handleApiRequest={ createStudio }
                adminList={ adminList }
            />

            <Section title="Estúdios" collapsible>
                <SectionCard padded={ true } className="w-full">
                    <div className='w-full flex flex-col gap-2'>
                        { studioList
                            ? studioList.map( ( studio: IFullStudio ) => (
                                <Card
                                    key={ studio.id }
                                    elevation={ 2 }
                                    className="w-full flex flex-col gap-2"
                                >
                                    <H3>{ studio.name }</H3>
                                    <div className='w-full flex flex-col sm:flex-row sm:justify-between gap-4'>
                                        <div className="flex flex-col basis-1/3">
                                            <div className="flex whitespace-nowrap flex-row text-gray-500 text-ellipsis gap-2 items-center">
                                                <FaPhoneAlt />
                                                { studio.phone }
                                            </div>
                                            <div className="flex whitespace-nowrap flex-row text-gray-500 text-ellipsis gap-2 items-center">
                                                <MdOutlineAlternateEmail />
                                                <Link href={ `mailto: ${ studio.email }` } target="_blank">
                                                    { studio.email }
                                                </Link>
                                            </div>
                                            <div className="flex whitespace-nowrap flex-row text-gray-500 text-ellipsis gap-2 items-center">
                                                <Link href="{ website }" target="_blank">
                                                    { studio.website }
                                                </Link>
                                            </div>
                                            <div className="flex whitespace-nowrap flex-row text-gray-500 text-ellipsis gap-2 items-center">
                                                <ImHome />
                                                { studio.address }
                                            </div>
                                        </div>
                                        <div className="flex flex-col text-left grow">
                                            <div className="text-gray-500">
                                                { studio.description }
                                            </div>
                                            <div className="text-gray-500">
                                                { adminList.find( admin => admin.id === studio.adminId )?.name }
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
                                        </div>
                                    </div>
                                    <Divider />
                                    <div className='flex w-full gap-4'>
                                        <H3>Salas</H3>
                                        <RoomForm
                                            room={ { id: 0, studioId: studio.id, name: '', capacity: 0 } as IFullRoom }
                                            action="create"
                                        />
                                        { studio.rooms?.map( room => (
                                            <RoomForm
                                                key={ room.id }
                                                room={ room }
                                                action="update"
                                            />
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
                    className='w-full sm:w-[80vw]'
                >
                    <StudioForm
                        schema={ NewStudioSchema }
                        handleApiRequest={ updateStudio }
                        adminList={ adminList }
                        studioData={ studioPopupData.studio }
                        admin={ adminList.find( user => user.id === studioPopupData.studio?.adminId ) }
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
