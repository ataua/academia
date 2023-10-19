'use client'

import { useSession } from "next-auth/react"
import { useRouter } from "next/router"
import { useEffect } from "react"
import Link from 'next/link';

const Admin = () => {
    const router = useRouter()
    const { data: session } = useSession()
    const user = session?.user

    useEffect( () => {
        if ( !user?.isInstructor ) router.push( '/' )
    }, [ router, user ] )

    return user?.isAdmin ?
        <>
            <h1>Admin</h1>
            <ul>
                <li><Link href='/cadastro'>alterar cadastro</Link></li>
                <li><Link href='/aluno'>alterar aluno</Link></li>
                <li><Link href='/instrutor'>alterar instrutor</Link></li>
                <li><Link href='/estudio'>alterar estúdio</Link></li>
                <li><Link href='/evento'>alterar evento</Link></li>
                { user?.isInstructor && <li><Link href='/instrutor'>acessar como instrutor</Link></li> }
            </ul>
        </>
        :
        <div>Loading...</div>
}

export default Admin
