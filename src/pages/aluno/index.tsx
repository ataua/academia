import WithAuth from "@/(components)/WithAuth"
import Home from ".."

const User = ( () => {

    return (
        <WithAuth role='user'>
            <Home />
        </WithAuth>
    )
} )

export default User
