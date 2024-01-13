import { H1 } from "@blueprintjs/core"
import { useSession } from "next-auth/react"
import Link from "next/link"

const Home = () => {
    const { data: session } = useSession()

    return (
        <>
            <H1 className='!text-b1'>Olá, { `${ session?.user?.name?.charAt( 0 ).toUpperCase() }${ session?.user?.name?.slice( 1 ) } ${ session?.user?.lastName?.charAt( 0 ).toUpperCase() }${ session?.user?.lastName?.slice( 1 ) }` }.</H1>
            <br />
            <p>Selecione uma opção no menu lateral, clicando na imagem do aplicativo.</p>
            <p>Novos usuários podem agendar uma aula gratuita.</p>
            <br />
            <p>Saiba mais sobre nossos espaços e nossa história, visite nosso site principal:</p>
            <p>
                <Link className='text-b1' href="https://casadeelo.com.br">Casa de Elo</Link>
            </p>
        </>
    )
}
export default Home
