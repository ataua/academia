'use client'

import { useSession } from "next-auth/react"
import { useRouter } from "next/router"
import { useEffect } from "react"

const Instructor = () => {
    const router = useRouter()
    const { data: session } = useSession()
    const user = session?.user

    useEffect( () => {
        if ( !user?.isInstructor ) router.push( '/' )
    }, [ router, user ] )

    return user?.isInstructor ?
    <>
        <h1>Instructor</h1>
        <ul>
            <li>verificar agenda</li>
            <li>programação de aulas</li>
            <li>programação de eventos</li>
            <li>alterar cadastro</li>
            <li>acessar como aluno</li>
            <li></li>
            <li></li>
        </ul>
    </>
        :
        <div>Loading...</div>
}

export default Instructor
