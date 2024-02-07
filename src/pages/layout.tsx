import Footer from "@/(components)/Footer"
import Header from "@/(components)/Header"
import Menu from "@/(components)/Menu"
import { useSession } from "next-auth/react"
import { useMemo } from "react"

const Layout = ( { children }: { children: React.ReactNode } ) => {
    const { data: session } = useSession()

    const left = useMemo(
        () => session?.user?.id ? '[280px]' : '0'
        , [ session?.user?.id ]
    )

    return (
        <>
            <Header />

            { session?.user?.id && <Menu /> }

            <div className={ `absolute top-[124px] left-${ left } right-0 h-full ` }>

                <main
                    className={ `flex flex-col items-center h-fit max-w-[960px] m-auto py-8 mt-[124px] grow ml-${ left } pl-${ left }` }
                >
                    { children }
                </main>

                <Footer />

            </div>
        </>
    )
}
export default Layout
