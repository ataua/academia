import Footer from "@/(components)/Footer"
import Header from "@/(components)/Header"
import Menu from "@/(components)/Menu"
import { useSession } from "next-auth/react"
import { useMemo } from "react"

const Layout = ( { children }: { children: React.ReactNode } ) => {
    const { data: session } = useSession()
    const left = useMemo( () => session?.user?.id ? '[260px]' : '0', [ session?.user?.id ] )

    return (
        <>
            <Header />

            { session?.user?.id && <Menu /> }

            <div className={ `sticky top-[124px] ${ session?.user?.id ? 'md:left-[260px] md:ml-[260px]' : 'left-0 ml-0' } right-0 h-fit ` }>

                <main
                    className={ `flex flex-col items-center h-fit max-w-[960px] m-auto py-8 mt-[124px] px-1` }
                >
                    { children }
                </main>

                <Footer />

            </div>
        </>
    )
}
export default Layout
