import WithAuth from "@/(components)/WithAuth"
import { H1 } from "@blueprintjs/core"

const InstructorSchedule = () => {
    return (
        <WithAuth role='instructor'>
            <H1>Agenda</H1>
        </WithAuth>
    )
}

export default InstructorSchedule
