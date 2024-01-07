import WithAuth from "@/(components)/WithAuth"
import Home from ".."

const Admin = () => {

    return (
        <WithAuth role='admin'>
            <Home />
        </WithAuth>
    )
}

export default Admin
