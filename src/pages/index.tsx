import { useSession } from "next-auth/react"

const Home = () => {
    const { data: session } = useSession()
    return (
        <div>
            <h1>Home</h1>
            { session && <div>
                <pre>
                    { JSON.stringify( session, null, 4 ) }
                </pre>
            </div> }
        </div>
    )
}
export default Home
