import Footer from "@/(components)/Footer"
import Header from "@/(components)/Header"
import Menu from "@/(components)/Menu"
import { useSession } from "next-auth/react"
import { useMemo } from "react"

const Layout = ( { children }: { children: React.ReactNode } ) => {
    const { data: session } = useSession()

    const left = session?.user?.id ? '[280px]' : '0'

    return (
        <>
            <Header />

            { session?.user?.id && <Menu /> }

            {/* <div className={ `sticky top-[124px] left-${ left } right-0 h-fit w-full pl-${ left }` }> */ }
            <div className={ `sticky top-[124px] left-[280px] ml-[280px] right-0 h-fit ` }>

                <main
                    className={ `flex flex-col items-center h-fit max-w-[960px] m-auto py-8 mt-[124px] ` }
                >
                    { children }
                </main>

                <Footer />

            </div>
        </>
    )
}
export default Layout
