import WithAuth from "@/(components)/WithAuth"
import { H1 } from "@blueprintjs/core"

const Events = () => {
    return (
        <WithAuth role='user'>
            <H1>Eventos</H1>
        </WithAuth>
    )
}

export default Events
