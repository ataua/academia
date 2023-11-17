import { useUser } from "@/context/UserContext"
import Link from "next/link"

const Unauthorized = () => {
    const { user } = useUser()

    return (
        <div>
            <h1>Não autorizado.</h1>
            <div>
                <p>Você não tem permissão para acessar o recurso solicitado.</p>
                { user?.role && <p>Seu perfil é <b>{ user?.role }.</b></p> }
                <p>Se acredita que seu perfil está incorreto, entre em contato com um administrador.</p>
            </div>
            <div>
                <Link href='/'>Voltar para a home</Link>
            </div>
        </div>
    )
}

export default Unauthorized
