import WithAuth from "@/(components)/WithAuth"
import Main from ".."

const Instructor = () => {

    return (
        <WithAuth role='instructor'>
            <Main />
        </WithAuth>
    )
}

export default Instructor
