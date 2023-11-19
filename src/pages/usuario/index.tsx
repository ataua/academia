import { useRouter } from "next/navigation"
import { useSession } from "next-auth/react"
import Loading from "@/(components)/Loading"

const User = ( () => {
    const router = useRouter()
    const { status } = useSession( {
        required: true,
        onUnauthenticated: () => router.replace( `/` )
    } )

    return status === 'loading' ? <Loading className='mt-6' /> : (
        <h1>Usuário</h1>
    );
} )

export default User
