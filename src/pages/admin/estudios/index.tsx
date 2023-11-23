import {
    Elevation,
    Button,
    Card,
    CardList,
    FormGroup,
    InputGroup,
    Section,
    SectionCard,
} from "@blueprintjs/core";
import WithAuth from "@/(components)/WithAuth";
import { IStudio } from "@/(types)/models"
import { GetServerSideProps } from "next"
import { FormEvent } from "react"
import { useToaster } from "@/(context)/toasterctx";

interface IFullStudio extends IStudio {
    id: number;
}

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

    // const res = await fetch( `${ process.env.NEXT_PUBLIC_API_URL }/studios` )
    // const studios = await res.json()
    // const studios: IFullStudio[] = []

    return { props: { studios } }
    // @ts-ignore FIXME: set data from api
} ) satisfies GetServerSideProps<{ studios: IFullStudio[] }>

const AdminStudioComponent = ( { studios }: { studios: IFullStudio[] } ) => {
    const { setToast } = useToaster()

    const handleSubmit = ( e: FormEvent<HTMLFormElement> ) => {
        e.preventDefault()
        const formData = new FormData( e.target as HTMLFormElement )
        const data = Object.fromEntries( formData )
        // validate
        console.log( data )
        setToast( {
            message: 'Não implementado...',
            intent: 'warning',
            icon: 'warning-sign',
        } )
        // send to backend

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
                        <form onSubmit={ handleSubmit }>
                            <FormGroup fill inline
                                labelFor="name"
                                label="Nome"
                            >
                                <InputGroup fill
                                    name='name' id='name'
                                    placeholder="Nome"
                                />
                            </FormGroup>

                            <FormGroup fill inline
                                labelFor="image"
                                label="Imagem"
                            >
                                <InputGroup fill
                                    name='image' id='image'
                                    placeholder="Imagem"
                                />
                            </FormGroup>

                            <FormGroup fill inline
                                labelFor="address"
                                label="Endereço"
                            >
                                <InputGroup fill
                                    name='address' id='address'
                                    placeholder="R. X, número... CEP XXXX-XXX"
                                />
                            </FormGroup>

                            <FormGroup fill inline
                                labelFor="phone"
                                label="Telefone"
                            >
                                <InputGroup fill
                                    name='phone' id='phone'
                                    placeholder="(41) 99999-9999"
                                />
                            </FormGroup>

                            <FormGroup fill inline
                                labelFor="email"
                                label="E-mail"
                            >
                                <InputGroup fill
                                    name='email' id='email'
                                    placeholder="exemplo@email.com"
                                />
                            </FormGroup>

                            <FormGroup fill inline
                                labelFor="description"
                                label="Descriçao"
                            >
                                <InputGroup fill
                                    name='description' id='description'
                                    placeholder="Dados do estúdio"
                                />
                            </FormGroup>

                            <FormGroup fill inline
                                labelFor="admin"
                                label="Responsável"
                            >
                                <InputGroup fill
                                    name='admin' id='admin'
                                    placeholder="Responsável pelo estúdio"
                                />
                            </FormGroup>

                            <Button className='ml-[auto]' text="Atualizar" type="submit" />
                        </form>
                    </Card>

                </SectionCard>
            </Section>

            <Section title="Estúdios" collapsible>
                <SectionCard padded={ true } className="w-full">
                    { studios ? (
                        studios.map( ( { id, name, address, phone, email, website, description, adminId }: IFullStudio ) => (
                            <CardList key={ id }>
                                <Card key={ id } elevation={ Elevation.TWO } className="mb-4 flex flex-row gap-4">
                                    <div className="flex flex-col">
                                        <div className="text-lg font-bold">
                                            { name }
                                        </div>
                                        <div className="text-lg font-bold">
                                            { address }
                                        </div>
                                        <div className="text-lg font-bold">
                                            { phone }
                                        </div>
                                        <div className="text-lg font-bold">
                                            { email }
                                        </div>
                                        <div className="text-lg font-bold">
                                            { website }
                                        </div>
                                    </div>
                                    <div className="flex flex-col text-left">
                                        <div className="text-lg font-bold">
                                            { description }
                                        </div>
                                        <div className="text-lg font-bold">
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

const AdminStudio = ( { studios }: { studios: IFullStudio[] } ) => (
    <WithAuth role='admin'>
        <AdminStudioComponent studios={ studios } />
    </WithAuth>
)

export default AdminStudio
