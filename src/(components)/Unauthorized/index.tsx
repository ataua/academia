import { IRole } from "@/(types)/models"
import Link from "next/link"

const Unauthorized = ( { role }: { role: string } ) => {

    return (
        <div>
            <h1>Não autorizado.</h1>
            <div>
                <p>Você não tem permissão para acessar o recurso solicitado.</p>
                { role && <p>Seu perfil é <b>{ role }.</b></p> }
                <p>Se acredita que seu perfil está incorreto, entre em contato com um administrador.</p>
            </div>
            <div>
                <Link href='/'>Voltar para a home</Link>
            </div>
        </div>
    )
}

export default Unauthorized
