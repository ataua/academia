import {
    Button,
    Card,
    Section,
    SectionCard,
    H3,
    Dialog,
    Divider,
    H1
} from "@blueprintjs/core";
import WithAuth from "@/(components)/WithAuth";
import { GetServerSideProps } from "next";
import { useState } from "react";
import { danger, success, useToaster } from "@/(context)/toasterctx";
import { NewStudioSchema } from "@/(schemas)/models.zod";
import { IFullRoom, IFullStudio, IFullUser, IStudio } from "@/(types)/models";
import Link from "next/link";
import api from "@/(lib)/axios";
import StudioForm from "@/(components)/StudioForm";
import RoomForm from "@/(components)/RoomForm";
import { FaPhoneAlt } from "react-icons/fa";
import { MdOutlineAlternateEmail } from "react-icons/md";
import { ImHome } from "react-icons/im";
import useSWR, { mutate } from "swr";
export const getServerSideProps = (async (context) => {
    try {
        const adminList = await api.server(context).get(`/users`)
            .then(res => res.data)
            .then(res => res.filter((user: IFullUser) => user.isAdmin))
        return { props: { adminList } }
    } catch (error: any) {
        console.error(error.status, error.message)
        return { props: { adminList: [] } }
    }
}) satisfies GetServerSideProps<{ adminList: IFullUser[] }>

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
    { adminList }: { adminList: IFullUser[] }
) => {
    const { setToast } = useToaster()
    const { data: studios, mutate: mutateStudios } = useSWR<IFullStudio[]>('/studios', () => {
        return api.client.get('/studios').then(res => res.data as IFullStudio[])
    })
    const [studioPopupData, setStudioPopupData] = useState<{ open: boolean, studio: IFullStudio | undefined }>({ open: false, studio: undefined })

    const createStudio = async (studioData: IStudio) => {


        const res = await api.client.post(
            `/studios`,
            studioData
        )
            .then(({ data }) => {
                if (data.id) {
                    mutateStudios()
                    setToast(success('Estúdio criado com sucesso.'));
                    return true
                } else {
                    setToast(danger('Erro ao criar estúdio.'))
                    return false
                }
            })
            .catch(error => {
                console.log(error)
                setToast(danger('Erro ao criar estúdio.'))
                return false
            })
        return res
    }

    const updateStudio = (studioData: IStudio) => {
        console.log(studioData)
        const res = api.client.patch(
            `/studios/${studioPopupData?.studio?.id}`,
            { ...studioPopupData?.studio, ...studioData }
        )
            .then(({ data }) => {
                if (data.id) {
                    mutateStudios()
                    setToast(danger('Estúdio atualizado.'));
                    setStudioPopupData({ open: false, studio: undefined })
                    return true
                } else {
                    setToast(danger('Erro ao atualizar estúdio.'));
                    return false
                }
            })
            .catch(error => {
                console.log(error)
                setToast(danger('Erro ao atualizar estúdio.'))
                return false
            })
        return res
    }

    const deleteStudio = (id: string) => {
        const res = api.client.delete(
            `/studios/${id}`
        )
            .then(({ status, data }) => {
                if (status === 204) {
                    mutateStudios()
                    setToast(success('Estúdio excluido com sucesso.'));
                    setStudioPopupData({ open: false, studio: undefined })
                    return true
                } else {
                    setToast(danger('Erro ao excluir estúdio.'));
                    return false
                }
            })
            .catch(error => {
                console.log(error)
                setToast(danger('Erro ao excluir estúdio.'))
                return false
            })
        return res
    }

    return (
        <>
            <H1>Gerenciamento de Estúdios</H1>

            <StudioForm
                title="Novo Estúdio"
                schema={NewStudioSchema}
                handleApiRequest={createStudio}
                adminList={adminList}
            />

            <Section title="Estúdios" collapsible className='rounded-md my-4'>
                <SectionCard padded={true} className="w-full rounded-md bg-[#def]">
                    <div className='w-full flex flex-col gap-2'>
                        {studios
                            ? studios.map((studio: IFullStudio) => (
                                <Card
                                    key={studio.id}
                                    elevation={2}
                                    className="w-full flex flex-col gap-2"
                                >
                                    <H3 className='text-b1'>{studio.name}</H3>
                                    <div className='w-full flex flex-col md:flex-row md:justify-between gap-4'>
                                        <div className="flex flex-col basis-1/3">
                                            <div className="flex whitespace-nowrap flex-row text-gray-500 text-ellipsis gap-2 items-center">
                                                <FaPhoneAlt />
                                                {studio.phone}
                                            </div>
                                            <div className="flex whitespace-nowrap flex-row text-gray-500 text-ellipsis gap-2 items-center">
                                                <MdOutlineAlternateEmail />
                                                <Link href={`mailto: ${studio.email}`} target="_blank">
                                                    {studio.email}
                                                </Link>
                                            </div>
                                            <div className="flex whitespace-nowrap flex-row text-gray-500 text-ellipsis gap-2 items-center">
                                                <Link href="{ website }" target="_blank">
                                                    {studio.website}
                                                </Link>
                                            </div>
                                            <div className="flex whitespace-nowrap flex-row text-gray-500 text-ellipsis gap-2 items-center">
                                                <ImHome />
                                                {studio.address}
                                            </div>
                                        </div>
                                        <div className="flex flex-col text-left grow">
                                            <div className="text-gray-500">
                                                {studio.description}
                                            </div>
                                            <div className="text-gray-500">
                                                {adminList.find(admin => admin.id === studio.adminId)?.name}
                                            </div>
                                        </div>
                                        <div className="flex flex-col text-left gap-4">
                                            <Button
                                                text="Excluir"
                                                intent="danger"
                                                className='btn'
                                                onClick={
                                                    () => { deleteStudio(String(studio.id)) }
                                                }
                                            />
                                            <Button
                                                text="Editar"
                                                intent="primary"
                                                className='btn'
                                                onClick={
                                                    () => { setStudioPopupData({ open: true, studio }) }
                                                }
                                            />
                                        </div>
                                    </div>
                                    <Divider />
                                    <div className='flex flex-col sm:flex-row w-full gap-4'>
                                        <H3 className='text-b1'>Salas</H3>
                                        <RoomForm
                                            room={{ id: 0, studioId: studio.id, name: '', capacity: 0 } as IFullRoom}
                                            action="create"
                                            mutateContainer={() => mutate('/studios')}
                                        />
                                        {studio.rooms?.map(room => (
                                            <RoomForm
                                                key={room.id}
                                                room={room}
                                                action="update"
                                                mutateContainer={() => mutate('/studios')}
                                            />
                                        ))}
                                    </div>
                                </Card>
                            ))
                            : <Card>Não há estúdios cadastrados.</Card>
                        }
                    </div>
                </SectionCard>

                <Dialog
                    title="Alterar Estúdio"
                    onClose={() => {
                        setStudioPopupData({ open: false, studio: undefined })
                    }}
                    isOpen={studioPopupData.open}
                    className='w-full sm:w-[80vw]'
                >
                    <StudioForm
                        schema={NewStudioSchema}
                        handleApiRequest={updateStudio}
                        adminList={adminList}
                        studioData={studioPopupData.studio}
                    />
                </Dialog>
            </Section >
        </>
    )
}

const AdminStudio = ({ adminList }: { adminList: IFullUser[] }) => (
    <WithAuth role='admin'>
        <AdminStudioComponent adminList={adminList} />
    </WithAuth>
)

export default AdminStudio
