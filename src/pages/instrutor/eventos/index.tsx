import WithAuth from "@/(components)/WithAuth"
import { H1 } from "@blueprintjs/core"

const InstructorEvents = () => {
    return (
        <WithAuth role='instructor'>
            <H1>Eventos</H1>
        </WithAuth>
    )
}

export default InstructorEvents
