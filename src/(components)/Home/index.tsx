import fullName from "@/(lib)/fullname"
import { H1 } from "@blueprintjs/core"
import { useSession } from "next-auth/react"
import Link from "next/link"

const Home = () => {
    const { data: session } = useSession()

    return (
        <>
            <H1 className='!text-b1'>Olá, { fullName( session?.user?.name as string, session?.user?.lastName as string ) }.</H1>
            <br />
            <p>Selecione uma opção no menu lateral, clicando na imagem do aplicativo.</p>
            <p>Novos usuários podem agendar uma aula gratuita.</p>
            <br />
            <p>Saiba mais sobre nossos espaços e nossa história, visite nosso site principal:</p>
            <p className='flex gap-4 mt-4'>
                <Link className='text-b1' href="https://casadeelo.com.br">Casa de Elo</Link>{ ` - ` }
                <Link className='text-b1' href="https://www.yogamudras.com.br">Yoga Mudras</Link>
            </p>
        </>
    )
}
export default Home
