'use client'
import { useSession } from "next-auth/react"
import { useRouter } from "next/router"

const Instructor = () => {
    const router = useRouter()
    const { data: session } = useSession()
    const user = session?.user

    if ( !user?.isInstructor ) router.push( '/' )

    return <>
        <h1>Instructor</h1>
    </>
}

export default Instructor
