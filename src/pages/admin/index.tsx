import { useSession } from "next-auth/react"
import { useRouter } from "next/router"
//'use client'

const Admin = () => {
    const router = useRouter()
    const { data: session } = useSession()
    const user = session?.user

    if ( !user?.isAdmin ) router.push( '/' )

    return <>
        <h1>Admin</h1>
    </>
}

export default Admin
