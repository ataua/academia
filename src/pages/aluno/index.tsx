import WithAuth from "@/(components)/WithAuth"
import Main from ".."

const User = ( () => {

    return (
        <WithAuth role='user'>
            <Main />
        </WithAuth>
    )
} )

export default User
