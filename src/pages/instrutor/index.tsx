import Loading from "@/(components)/Loading"
import { useSession } from "next-auth/react"
import { redirect } from "next/navigation"

const Instructor = () => {
    const { data: session } = useSession( {
        required: true, onUnauthenticated () {
            redirect( '/' )
        }
    } )

    return (
        <>
            <h1>Instrutor</h1>
        </>
    )
}

export default Instructor
