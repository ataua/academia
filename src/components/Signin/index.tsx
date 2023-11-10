import Loading from "@/components/Loading"
import Registration from "@/components/Registration"
import { defaultUser, useUser } from "@/context/UserContext"
import Err from "@/lib/err"
import { IUser } from "@/types/models"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import { Suspense } from "react"
import { NewUserSchema } from '@/schemas/models.zod';

const SignIn = () => {
    const router = useRouter()
    const { user, setUser } = useUser()
    const handleSubmit = async ( body: FormData ) => {
        await fetch( `${ process.env.NEXT_PUBLIC_API_URL }/users`, {
            method: 'POST',
            body,
        } )
            .then( fetchData => fetchData.json() )
            .then( userData => {
                signIn( 'credentials', { email: userData.email, password: userData.password, redirect: false } )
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
                            setUser( userData as unknown as IUser )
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
                <Registration handleSubmit={ handleSubmit } user={ defaultUser } validationSchema={ NewUserSchema } />
            </Suspense>
        </>
    )
}

export default SignIn
