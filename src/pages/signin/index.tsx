'use client'
import Loading from "@/components/Loading"
import Registration from "@/components/Registration"
import { defaultUser, useUser } from "@/context/UserContext"
import Err from "@/lib/err"
import { IUser } from "@/types/models"
import { signIn, useSession } from "next-auth/react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Suspense } from "react"

const SignIn = () => {
    const { update } = useSession()
    const router = useRouter()
    const { user, setUser } = useUser()

    const handleSubmit = ( e: React.FormEvent<HTMLFormElement> ) => {
        e.preventDefault()

        // TODO: validações

        const formData = new FormData( e.target as HTMLFormElement )
        const data = Object.fromEntries( formData )
        delete data.repeat_password
        fetch( `${ process.env.NEXT_PUBLIC_API_URL }/users/`, {
            method: 'POST',
            headers: { "Content-Type": "application/json; charset=UTF-8" },
            body: JSON.stringify( data )
        } )
            .then( fetchData => fetchData.json() )
            .then( ( { email } ): void => {
                signIn( 'credentials', { email, password: data.password, redirect: false } )
                    .then( signInData => {
                        if ( signInData ) {
                            return signInData
                        }
                        throw new Err( 500, 'Unable to authenticate user.' )
                    } )
                    .then( ( { error, status, ok, url } ) => {
                        if ( error ) {
                            console.log( `Error ${ status }: `, error )
                        }
                        if ( ok ) {
                            setUser( data as unknown as IUser )
                            router.push( url || '/' )
                        }
                    } )
                    .catch( error => {
                        console.error( error )
                    } )
            } )
    }

    return (
        <>
            <Suspense fallback={ <Loading /> }>
                <h1>Novo usuário</h1>
                <p>Já tem cadastro? Acesse aqui: <Link href={ '/login' }
                    className="form-input px-4 py-2 rounded-md font-bold bg-teal-100 hover:bg-green-400 hover:text-white m-2">Entrar</Link></p>
                <p>Por favor, preencha seus dados para fazer um novo cadastro.</p>
                <Registration handleSubmit={ handleSubmit } user={ defaultUser } />
            </Suspense>
        </>
    )
}

export default SignIn
