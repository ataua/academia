import WithAuth from "@/(components)/WithAuth"

const InstructorClasses = () => {
    return (
        <WithAuth role='instructor'>
            <h1>Aulas</h1>
        </WithAuth>
    )
}

export default InstructorClasses
