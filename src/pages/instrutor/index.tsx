import WithAuth from "@/(components)/WithAuth"

const Instructor = () => {

    return (
        <WithAuth role='instructor'>
            <h1>Instrutor</h1>
        </WithAuth>
    )
}

export default Instructor
