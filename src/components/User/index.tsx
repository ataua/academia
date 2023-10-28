import { IUser } from "@/types/models"
import Link from "next/link"

const User = ( { user = { name: '', email: '', isAdmin: false, isInstructor: false } as IUser } ) => {

    return <>
        <h3>{ user.name }</h3>
        <p>{ user.email }</p>

        { user.isAdmin && <>
            <h2>Menu Admin</h2>
            <ul>
                <li><Link href='/admin/cadastro'>gerir cadastro</Link></li>
                <li><Link href='/admin/aluno'>gerir aluno</Link></li>
                <li><Link href='/admin/instrutor'>gerir instrutor</Link></li>
                <li><Link href='/admin/estudio'>gerir estúdio</Link></li>
                <li><Link href='/admin/evento'>gerir evento</Link></li>
            </ul>
        </> }

        { user.isInstructor && <>
            <h2>Menu instrutor</h2>
            <ul>
                <li><Link href='/instrutor/agenda'>verificar agenda</Link></li>
                <li><Link href='/instrutor/aulas'>programação de aulas</Link></li>
                <li><Link href='/instrutor/eventos'>programação de eventos</Link></li>
            </ul>
        </> }

        <h2>Menu Aluno</h2>
        <ul>
            <li><Link href='/agenda'>minha agenda</Link></li>
            <li><Link href='/aulas'>agendar aulas</Link></li>
            <li><Link href='/eventos'>agendar eventos eventos</Link></li>
            <li><Link href='/cadastro'>alterar cadastro</Link></li>
        </ul>
    </>
}
export default User
