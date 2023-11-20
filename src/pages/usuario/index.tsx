import { useRouter } from "next/navigation"
import { useSession } from "next-auth/react"
import Loading from "@/(components)/Loading"
import { Suspense } from "react"

const User = ( () => {
    const router = useRouter()
    const { data: session } = useSession( {
        required: true,
        onUnauthenticated: () => router.push( '/unauthorized' )
    } )

    return (
        <Suspense fallback={ <Loading /> }>
            { session && (
                <h1>Usuário</h1>
            ) }
        </Suspense>
    )
} )

export default User
