import WithAuth from "@/(components)/WithAuth"

const InstructorSchedule = () => {
    return (
        <WithAuth role='instructor'>
            <h1>Agenda</h1>
        </WithAuth>
    )
}

export default InstructorSchedule
