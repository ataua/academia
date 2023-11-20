import WithAuth from "@/(components)/WithAuth"

const Schedule = () => {
    return (
        <WithAuth role='user'>
            <h1>Agenda</h1>
        </WithAuth>
    )
}

export default Schedule
