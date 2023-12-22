import WithAuth from "@/(components)/WithAuth"
import { H1 } from "@blueprintjs/core"

const Instructor = () => {

    return (
        <WithAuth role='instructor'>
            <H1>Instrutor</H1>
        </WithAuth>
    )
}

export default Instructor
