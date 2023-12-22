import WithAuth from "@/(components)/WithAuth"
import { H1 } from "@blueprintjs/core"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"

const Admin = () => {

    return (
        <WithAuth role='admin'>
            <H1>Admin</H1>
        </WithAuth>
    )
}

export default Admin
