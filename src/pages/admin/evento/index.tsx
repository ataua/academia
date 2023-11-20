import WithAuth from "@/(components)/WithAuth";
import { IEvent } from "@/(types)/models"
import { Button, Card, CardList, FormGroup, InputGroup, Section, SectionCard } from "@blueprintjs/core"
import { GetServerSideProps } from "next"
import { FormEvent, useState } from "react"

interface IFullEvent extends IEvent {
    id: number;
    name: string;
    type: 'class' | 'meeting';
    description?: string;
    price: number;
    priceType: 'monthly' | 'once';
    repeat: number;
    instructorId: string;
    roomId: number;
    availableSpots: number;
    isAuthorized: boolean;
}

export const getServerSideProps = ( async ( context ) => {
    const res = await fetch( `${ process.env.NEXT_PUBLIC_API_URL }/events` )
    const events: IFullEvent[] = await res.json()
    return { props: { events } }
} ) satisfies GetServerSideProps<{ events: IFullEvent[] }>

const AdminEvent = ( { events }: { events: IFullEvent[] } ) => {
    const [ filteredEvents, setFilteredEvents ] = useState<IFullEvent[]>( events )

    console.log( events )

    const handleSubmit = ( e: FormEvent<HTMLFormElement> ) => {
        e.preventDefault()
        const formData = new FormData( e.target as HTMLFormElement )
        const data = Object.fromEntries( formData )
        // validate -- admin should be able to create event on the desired studio
        console.log( data )
        // send to backend
    }

    return (
        <WithAuth role='admin'>
            <h1>Gerenciamento de Eventos</h1>

            <Section title="Criar Novo Evento" className='mb-4' collapsible>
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
                                labelFor="tipo"
                                label="Tipo"
                            >
                                <InputGroup fill
                                    name='tipo' id='tipo'
                                    placeholder="class / meeting"
                                />
                            </FormGroup>

                            <FormGroup fill inline
                                labelFor="price"
                                label="Valor"
                            >
                                <InputGroup fill
                                    name='price' id='price'
                                    placeholder="R$ 0,00"
                                />
                            </FormGroup>

                            <FormGroup fill inline
                                labelFor="priceType"
                                label="Recorrência"
                            >
                                <InputGroup fill
                                    name='priceType' id='priceType'
                                    placeholder="único / mensal"
                                />
                            </FormGroup>

                            <FormGroup fill inline
                                labelFor="repeat"
                                label="Duração"
                            >
                                <InputGroup fill
                                    name='repeat' id='repeat'
                                    placeholder="4 meses"
                                />
                            </FormGroup>

                            <FormGroup fill inline
                                labelFor="instructor"
                                label="Instrutor"
                            >
                                <InputGroup fill
                                    name='instructor' id='instructor'
                                    placeholder="Hermógenes Patanjali"
                                />
                            </FormGroup>

                            <FormGroup fill inline
                                labelFor="room"
                                label="sala"
                            >
                                <InputGroup fill
                                    name='instructor' id='instructor'
                                    placeholder="Mudras - sala 01"
                                />
                            </FormGroup>

                            <FormGroup fill inline
                                labelFor="availableSpots"
                                label="Vagas"
                            >
                                <InputGroup fill
                                    name='availableSpots' id='availableSpots'
                                    placeholder="30"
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

                            <FormGroup fill inline
                                labelFor="isAuthorized"
                                label="Autorizado?"
                            >
                                <InputGroup fill
                                    name='isAuthorized' id='isAuthorized'
                                    placeholder="Sim / Não"
                                />
                            </FormGroup>

                            <Button className='ml-[auto]' text="Atualizar" type="submit" />
                        </form>
                    </Card>

                </SectionCard>
            </Section>

            <Section title="Eventos" collapsible>
                <SectionCard padded={ true } className='w-full' >
                    { filteredEvents.length
                        ? filteredEvents.map( ( { id, name, type, description, price, priceType, repeat, instructorId, roomId, availableSpots, isAuthorized, } ) => (
                            <CardList key={ id }>
                                <Card>{ name }</Card>
                                <Card>{ type }</Card>
                                <Card>{ description }</Card>
                                <Card>{ price }</Card>
                                <Card>{ priceType }</Card>
                                <Card>{ repeat }</Card>
                                <Card>{ instructorId }</Card>
                                <Card>{ roomId }</Card>
                                <Card>{ availableSpots }</Card>
                                <Card>{ isAuthorized }</Card>
                            </CardList>
                        ) )
                        : <CardList><Card>Não há eventos cadastrados.</Card></CardList>
                    }
                </SectionCard>
            </Section>
        </WithAuth>
    )
}

export default AdminEvent
