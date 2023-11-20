import Loading from "@/(components)/Loading"
import { useSession } from "next-auth/react"
import { redirect, useRouter } from "next/navigation"
import { Suspense } from "react"

const Admin = () => {
    const router = useRouter()
    const { data: session } = useSession( {
        required: true,
        onUnauthenticated: () => router.push( '/unauthorized' )
    } )

    return (
        <Suspense fallback={ <Loading /> }>
            { session && (
                <h1>Admin</h1>
            ) }
        </Suspense>
    )
}

export default Admin
