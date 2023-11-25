import {
    Elevation,
    Button,
    Card,
    CardList,
    FormGroup,
    InputGroup,
    Section,
    SectionCard,
    H3,
    TextArea,
    Dialog
} from "@blueprintjs/core";
import WithAuth from "@/(components)/WithAuth";
import { GetServerSideProps } from "next"
import { FormEvent, useState, useEffect } from "react"
import { useToaster } from "@/(context)/toasterctx";
import { StudioSchema } from "@/(schemas)/models.zod";
import { ZodFormattedError } from "zod";
import { IFullStudio, IFullUser } from "@/(types)/models";
import ReactInputMask from "react-input-mask";
import axios from "axios";

export const getServerSideProps = ( async ( context ) => {

    const studios = [ {
        id: 1,
        name: 'Studio 1',
        imageId: null,
        address: 'R dos bobos, 0',
        phone: '(41) 91234-4567',
        email: 'faleco@nosco.com',
        website: 'https://yoga.health',
        description: 'Um estúdio bacana',
        adminId: 'a1a1a1aa1',
        createdAt: null,
        updatedAt: null,
    } ]

    const adminList = await axios.get( `${ process.env.NEXT_PUBLIC_API_URL }/users` )
        .then( ( { data }: { data: IFullUser[] } ) => data.filter( user => user.role === 'admin' ) )

    // const studios = await axios.get( `${ process.env.NEXT_PUBLIC_API_URL }/studios` ).data

    return { props: { studios, adminList } }
    // @ts-ignore FIXME: set data from api
} ) satisfies GetServerSideProps<{ studios: IFullStudio[] }>

interface IError {
    id: string[];
    name: string[];
    address: string[];
    phone: string[];
    email: string[];
    website: string[];
    description: string[];
    adminId: string[];
}

const AdminStudioComponent = ( { studios, adminList }: { studios: IFullStudio[], adminList: IFullUser[] } ) => {
    const { setToast } = useToaster()
    const [ studiosList, setStudiosList ] = useState<IFullStudio[]>( studios )
    const [ errors, setErrors ] = useState<ZodFormattedError<IError, string>>()
    // const [ adminList, setAdminList ] = useState<IFullUser[]>()
    const [ studioAdmin, setStudioAdmin ] = useState<IFullUser>()
    const [ studioAdminPpopupData, setStudioAdminPopupData ] = useState( { open: false, id: '', name: '' } )

    // useEffect( () => {
    //     axios.get( `${ process.env.NEXT_PUBLIC_API_URL }/users` )
    //         .then( ( { data }: { data: IFullUser[] } ) => {
    //             const list = data.filter( user => user.role === 'admin' )
    //             setAdminList( list )
    //         } )
    // }, [] )

    const handleSetStudioAdmin = async () => {
        console.log( adminList )
    }

    const handleSubmit = ( e: FormEvent<HTMLFormElement> ) => {
        e.preventDefault()
        const formData = new FormData( e.target as HTMLFormElement )
        const studioData = Object.fromEntries( formData )
        // validate

        const validation = StudioSchema.safeParse( studioData )
        if ( validation.success ) {
            // send to backend
            setToast( {
                message: 'Não implementado...',
                intent: 'warning',
                icon: 'warning-sign',
                key: Date.now()
            } )
        } else {
            console.log( validation.error )
            setErrors( validation?.error?.format() )
        }
    }

    return (
        <>
            <h1>Gerenciamento de Estúdios</h1>

            <Section title="Inserir Novo Estúdio" className='mb-4' collapsible>
                <SectionCard
                    padded={ true }
                    className=''
                >
                    <Card>
                        <form onSubmit={ handleSubmit }
                            className='flex flex-col p-4 m-4 gap-2 rounded-md border border-gray-300 bp5-elevation-2'
                        >
                            <label
                                className='w-full flex flex-row gap-6'
                            >
                                <span className='min-w-[150px]'>Nome</span>
                                <input id="name" name='name'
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
                                <span className='min-w-[150px]'>Imagem</span>
                                <input id="image" name='image'
                                    placeholder="imagem"
                                    className='w-full'
                                />
                            </label>

                            <label
                                className='w-full flex flex-row gap-6'
                            >
                                <span className='min-w-[150px]'>Endereço</span>
                                <input id="address" name='address'
                                    placeholder="Endereço"
                                    className='w-full'
                                />
                            </label>

                            <label
                                className='w-full flex flex-row gap-6'
                            >
                                <span className='min-w-[150px]'>Telefone</span>
                                <ReactInputMask type='tel' mask="(99) 99999-9999" id="whatsapp" name='whatsapp' placeholder="(41) 9xxxx-xxxx" />
                            </label>

                            <label
                                className='w-full flex flex-row gap-6'
                            >
                                <span className='min-w-[150px]'>E-mail</span>
                                <input id="email" name='email'
                                    placeholder="exemplo@email.com"
                                    className='w-full'
                                />
                            </label>

                            <div
                                className='w-full flex flex-row gap-6'
                            >
                                <span className='min-w-[150px]'>Responsável</span>
                                { studioAdmin && <span>{ studioAdmin.name } { studioAdmin.lastName }</span> }
                                <Button
                                    text={ `${ studioAdmin ? 'Aterar ' : 'Adicionar ' } Responsável` }
                                    type="button"
                                    onClick={ () => setStudioAdminPopupData( ( data ) => ( { ...data, open: true } ) ) }
                                    intent='primary'
                                    className='btn'
                                />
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

                            <Button className='ml-[auto]' text="Atualizar" type="submit" />
                        </form>
                    </Card>
                </SectionCard>
                <Dialog
                    title="Selecionar responsável"
                    onClose={ () => setStudioAdminPopupData( ( data ) => ( {
                        ...data,
                        open: false,
                    } ) ) }
                    isOpen={ studioAdminPpopupData.open }
                >
                    { adminList?.map( admin => <Button
                        key={ admin.id }
                        text={ admin.name + ' ' + admin.lastName }
                        onClick={ () => { setStudioAdmin( admin ); setStudioAdminPopupData( ( data ) => ( { ...data, open: false } ) ) } }
                    /> ) }
                </Dialog>
            </Section>

            <Section title="Estúdios" collapsible>
                <SectionCard padded={ true } className="w-full">
                    { studiosList ? (
                        studiosList.map( ( { id, name, address, phone, email, website, description, adminId }: IFullStudio ) => (
                            <CardList key={ id }>
                                <Card key={ id } elevation={ Elevation.TWO } className="mb-4 flex flex-row gap-4">
                                    <div className="flex flex-col">
                                        <H3>{ name }, IUser</H3>
                                        <div className="text-gray-500">
                                            { address }
                                        </div>
                                        <div className="text-gray-500">
                                            { phone }
                                        </div>
                                        <div className="text-gray-500">
                                            { email }
                                        </div>
                                        <div className="text-gray-500">
                                            { website }
                                        </div>
                                    </div>
                                    <div className="flex flex-col text-left">
                                        <div className="text-gray-500">
                                            { description }
                                        </div>
                                        <div className="text-gray-500">
                                            { adminId }
                                        </div>
                                    </div>
                                </Card>
                            </CardList>
                        ) )
                    ) : (
                        <CardList>
                            <Card>Não há estúdios cadastrados.</Card>
                        </CardList>
                    ) }
                </SectionCard>
            </Section>
        </>
    )
}

const AdminStudio = ( { studios, adminList }: { studios: IFullStudio[], adminList: IFullUser[] } ) => (
    <WithAuth role='admin'>
        <AdminStudioComponent studios={ studios } adminList={ adminList } />
    </WithAuth>
)

export default AdminStudio
