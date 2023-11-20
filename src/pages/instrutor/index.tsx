import Loading from "@/(components)/Loading"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { Suspense } from "react"

const Instructor = () => {
    const router = useRouter()
    const { data: session } = useSession( {
        required: true, onUnauthenticated () {
            router.replace( '/unauthorized' )
        }
    } )

    return (
        <Suspense fallback={ <Loading /> }>
            { session && (
                <h1>Instrutor</h1>
            ) }
        </Suspense>
    )
}

export default Instructor
