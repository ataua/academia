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
import { IFullRoom, IFullStudio, IFullUser, IStudio } from "@/(types)/models";
import ReactInputMask from "react-input-mask";
import axios from "axios";
import ImageForm from "@/(components)/ImageForm";
import Link from "next/link";
import api from "@/(lib)/axios";
import StudioForm from "@/(components)/StudioForm";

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
    const [ roomPopupData, setRoomPopupData ] = useState<{ open: boolean, rooms: IFullRoom[] | undefined }>( { open: false, rooms: undefined } )
    const [ imageId, setImageId ] = useState<number | undefined>( undefined )
    const [ studioPopupData, setStudioPopupData ] = useState<{ open: boolean, studio: IFullStudio | undefined }>( { open: false, studio: undefined } )


    const createStudio = ( studioData: IStudio ) => {
        const res = api.client.post(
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
        console.log( studioData )

        setStudioPopupData( { open: false, studio: undefined } )

        const res = new Promise<boolean>( ( resolve, reject ) => {
            return true
        } )
        return res
    }


    return (
        <>
            <h1>Gerenciamento de Estúdios</h1>

            <StudioForm
                title="Novo Estúdio"
                schema={ NewStudioSchema }
                handleApiRequest={ createStudio }
                adminList={ adminList }
            />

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
                    className='w-full sm:w-[80vw]'
                >
                    <StudioForm
                        // title="Alterar Estúdio"
                        schema={ NewStudioSchema }
                        handleApiRequest={ updateStudio }
                        adminList={ adminList }
                        studioData={ studioPopupData.studio }
                        admin={ adminList.find( user => user.id === studioPopupData.studio?.adminId ) }
                    />
                </Dialog>

                <Dialog
                    title="Salas"
                    onClose={ () => {
                        setRoomPopupData( { open: false, rooms: undefined } )
                    } }
                    isOpen={ roomPopupData.open }
                >
                    < Button
                        onClick={ () => {
                            setRoomPopupData( { open: false, rooms: undefined } )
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
