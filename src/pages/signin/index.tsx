'use client'
import Loading from "@/components/Loading"
import Registration from "@/components/Registration"
import { defaultUser, useUser } from "@/context/UserContext"
import { IUser } from "@/types/models"
import { signIn, useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { Suspense } from "react"

const SignIn = () => {
    const { update } = useSession()
    const router = useRouter()
    const { user, setUser } = useUser()

    const handleSubmit = async ( e: React.FormEvent<HTMLFormElement> ) => {
        e.preventDefault()

        // TODO: validações

        const formData = new FormData( e.target as HTMLFormElement )
        const data = Object.fromEntries( formData )
        delete data.repeat_password
        const fetchUser = await fetch( `${ process.env.NEXT_PUBLIC_API_URL }/users/`, {
            method: 'POST',
            headers: { "Content-Type": "application/json; charset=UTF-8" },
            body: JSON.stringify( data )
        } )
            .then( data => data.json() )
            .then( userData => {
                setUser( userData as unknown as IUser )
                signIn( 'credentials', { email: userData.email, password: data.password }, '/' )
            } )
    }

    return <Suspense fallback={ <Loading /> }>
        <h1>Novo usuário</h1>
        <p>Já tem cadastro? Acesse aqui: <button onClick={ () => router.push( '/login' ) }
            className="form-input px-4 py-2 rounded-md font-bold bg-teal-100 hover:bg-green-400 hover:text-white m-2">Entrar</button></p>
        <p>Por favor, preencha seus dados para fazer um novo cadastro.</p>
        <Registration handleSubmit={ handleSubmit } user={ defaultUser } />
    </Suspense>
}

export default SignIn
