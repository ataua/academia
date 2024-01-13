import WithAuth from "@/(components)/WithAuth"
import Main from ".."

const Admin = () => {

    return (
        <WithAuth role='admin'>
            <Main />
        </WithAuth>
    )
}

export default Admin
