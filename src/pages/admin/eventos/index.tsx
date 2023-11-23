import WithAuth from "@/(components)/WithAuth";
import { useToaster } from "@/(context)/toasterctx";
import { IEvent } from "@/(types)/models"
import {
    Button,
    Card,
    CardList,
    Elevation,
    FormGroup,
    H3,
    InputGroup,
    Section,
    SectionCard
} from "@blueprintjs/core"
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
    imageId: number;
    isAuthorized: boolean;
}

export const getServerSideProps = ( async ( context ) => {

    const events = [
        {
            id: 3,
            name: 'Pranayamas',
            type: 'meeting',
            description: 'Exercícios de respiração pra fazer em casa',
            price: 8000,
            priceType: 'once',
            repeat: 4,
            instructorId: 'alalala',
            roomId: 14,
            availableSpots: 12,
            imageId: 3,
            isAuthorized: false,
        },
        {
            id: 8,
            name: 'Kephalasanas',
            type: 'meeting',
            description: 'Exercícios que vão virar seu mundo de cabeça para baixo',
            price: 16000,
            priceType: 'once',
            repeat: 4,
            instructorId: 'Patanjali',
            roomId: 6,
            availableSpots: 26,
            imageId: null,
            isAuthorized: true,
        },
    ]

    // const res = await fetch( `${ process.env.NEXT_PUBLIC_API_URL }/events` )
    // const events: IFullEvent[] = await res.json()
    return { props: { events } }

    //  @ts-ignore FIXME: passar dados da api
} ) satisfies GetServerSideProps<{ events: IFullEvent[] }>

const AdminEventContent = ( { events }: { events: IFullEvent[] } ) => {
    const [ filteredEvents, setFilteredEvents ] = useState<IFullEvent[]>( events )
    const { setToast } = useToaster()

    console.log( events )

    const handleSubmit = ( e: FormEvent<HTMLFormElement> ) => {
        e.preventDefault()
        const formData = new FormData( e.target as HTMLFormElement )
        const data = Object.fromEntries( formData )
        // validate -- admin should be able to create event on the desired studio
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
                        ? filteredEvents.map( ( { id, name, type, description, price, priceType, repeat, instructorId, roomId, availableSpots, isAuthorized, imageId } ) => (
                            <CardList key={ id }>
                                <Card key={ id } elevation={ Elevation.TWO } className="mb-4 flex flex-row gap-4">
                                    <div className="flex flex-col">
                                        <H3>
                                            { name }
                                        </H3>

                                        <div className="text-lg font-bold">
                                            { type }
                                        </div>
                                        <div className="text-lg font-bold">
                                            { description }
                                        </div>
                                        <div className="text-lg font-bold">
                                            { price }
                                        </div>
                                        <div className="text-lg font-bold">
                                            { priceType }
                                        </div>
                                        <div className="text-lg font-bold">
                                            { repeat }
                                        </div>
                                        <div className="text-lg font-bold">
                                            { instructorId }
                                        </div>
                                        <div className="text-lg font-bold">
                                            { roomId }
                                        </div>
                                        <div className="text-lg font-bold">
                                            { availableSpots }
                                        </div>
                                        <div className="text-lg font-bold">
                                            { isAuthorized }
                                        </div>
                                        <div className="text-lg font-bold">
                                            { imageId }
                                        </div>

                                    </div>
                                </Card>
                            </CardList>
                        ) )
                        : <CardList><Card>Não há eventos cadastrados.</Card></CardList>
                    }
                </SectionCard>
            </Section>
        </>
    )
}

const AdminEvent = ( { events }: { events: IFullEvent[] } ) => (
    <WithAuth role='admin'>
        <AdminEventContent events={ events } />
    </WithAuth>
)

export default AdminEvent
