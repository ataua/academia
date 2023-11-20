import WithAuth from "@/(components)/WithAuth"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"

const Admin = () => {

    return (
        <WithAuth role='admin'>
            <h1>Admin</h1>
        </WithAuth>
    )
}

export default Admin
