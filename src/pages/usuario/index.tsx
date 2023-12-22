import WithAuth from "@/(components)/WithAuth"
import { H1 } from "@blueprintjs/core"

const User = ( () => {

    return (
        <WithAuth role='user'>
            <H1>Usuário</H1>
        </WithAuth>
    )
} )

export default User
