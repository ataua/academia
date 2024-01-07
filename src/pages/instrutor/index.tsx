import WithAuth from "@/(components)/WithAuth"
import Home from ".."

const Instructor = () => {

    return (
        <WithAuth role='instructor'>
            <Home />
        </WithAuth>
    )
}

export default Instructor
