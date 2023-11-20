import WithAuth from "@/(components)/WithAuth"

const InstructorEvents = () => {
    return (
        <WithAuth role='instructor'>
            <h1>Eventos</h1>
        </WithAuth>
    )
}

export default InstructorEvents
