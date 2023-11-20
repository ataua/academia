import WithAuth from "@/(components)/WithAuth"

const Events = () => {
    return (
        <WithAuth role='user'>
            <h1>Eventos</h1>
        </WithAuth>
    )
}

export default Events
