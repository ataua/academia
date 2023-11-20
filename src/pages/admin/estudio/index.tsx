import WithAuth from "@/(components)/WithAuth";
import { IStudio } from "@/(types)/models"
import { Button, Card, CardList, FormGroup, InputGroup, Section, SectionCard } from "@blueprintjs/core"
import { GetServerSideProps } from "next"
import { FormEvent } from "react"

interface IFullStudio extends IStudio {
    id: number;
    name: string;
    admin: string;
}

export const getServerSideProps = ( async ( context ) => {
    // const res = await fetch( `${ process.env.NEXT_PUBLIC_API_URL }/studios` )
    // const studios = await res.json()
    const studios: IFullStudio[] = []
    return { props: { studios } }
} ) satisfies GetServerSideProps<{ studios: IFullStudio[] }>

const AdminStudium = ( { studios }: { studios: IFullStudio[] } ) => {

    const handleSubmit = ( e: FormEvent<HTMLFormElement> ) => {
        e.preventDefault()
        const formData = new FormData( e.target as HTMLFormElement )
        const data = Object.fromEntries( formData )
        // validate
        console.log( data )
        // send to backend

    }

    return (
        <WithAuth role='admin'>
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
                <SectionCard padded={ true } className='w-full' >
                    { studios
                        ? studios.map( ( { id, name, address, phone, email, website, description, admin }: IFullStudio ) => (
                            <CardList key={ id }>
                                <Card>{ name }</Card>
                                <Card>{ address }</Card>
                                <Card>{ phone }</Card>
                                <Card>{ email }</Card>
                                <Card>{ website }</Card>
                                <Card>{ description }</Card>
                                <Card>{ admin }</Card>
                            </CardList>
                        ) )
                        : <CardList><Card>Não há estúdios cadastrados.</Card></CardList>
                    }
                </SectionCard>
            </Section>
        </WithAuth>
    )
}

export default AdminStudium
