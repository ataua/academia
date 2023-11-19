import Loading from "@/(components)/Loading"
import { useSession } from "next-auth/react"
import { redirect } from "next/navigation"

const Admin = () => {
    const { data: session } = useSession( {
        required: true, onUnauthenticated () {
            redirect( '/' )
        }
    } )

    return (
        <>
            <h1>Admin</h1>
        </>
    )
}

export default Admin
