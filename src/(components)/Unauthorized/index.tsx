import { IRole } from "@/(types)/models"
import { H1 } from "@blueprintjs/core"
import Link from "next/link"

const Unauthorized = ( { role }: { role?: string } ) => {

    return !!role ? (
        <div>
            <H1>Não autorizado.</H1>
            <div>
                <p>Você não tem permissão para acessar o recurso solicitado.</p>
                <p>Seu perfil é <b>{ role }.</b></p>
                <p>Se acredita que seu perfil está incorreto, entre em contato com um administrador.</p>
            </div>
            <div>
                <Link href='/'>Voltar para a home</Link>
            </div>
        </div>
    ) : (
        <div>
            <H1>Não autenticado.</H1>
            <div>
                <p>Você precisa estar logado no sistema para acessar essa página. Por favor, faça o login.</p>
            </div>
            <div>
                <Link href='/'>Voltar para a home</Link>
            </div>
        </div>
    )
}

export default Unauthorized
