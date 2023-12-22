import WithAuth from "@/(components)/WithAuth"
import { H1 } from "@blueprintjs/core"

const Classes = () => {
    return (
        <WithAuth role='user'>
            <H1>Aulas</H1>
        </WithAuth>
    )
}

export default Classes
