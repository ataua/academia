import WithAuth from "@/(components)/WithAuth"

const User = ( () => {

    return (
        <WithAuth role='user'>
            <h1>Usuário</h1>
        </WithAuth>
    )
} )

export default User
