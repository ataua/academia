import Footer from "@/(components)/Footer";
import Header from "@/(components)/Header";
import Menu from "@/(components)/Menu";
import { useSession } from "next-auth/react";
import { Suspense, useEffect, useMemo } from "react";

const Layout = ( { children }: { children: React.ReactNode } ) => {
    const { data: session } = useSession()

    const left = useMemo( () => session?.user?.id ? '[280px]' : '0', [ session?.user?.id ] )

    return <>
        <Header
            className='header pb-[4px] bg-gradient-to-br from-b1 to-slate-400 fixed top-0 left-0 right-0 z-20'
        />

        { session?.user?.id && (
            <Menu
                className='py-4 bg-a1 fixed top-[124px] left-0 bottom-0 z-10 overflow-y-auto w-[280px]'
            />
        ) }

        <main className={ `main w-full h-full overflow-y-auto ${ session?.user?.id ? 'pl-[280px]' : 'left-0' }` }>
            <div className="py-8 pr-4 m-auto h-fit max-w-[1080px]">
                { children }
            </div>

            <Footer className={ `footer flex flex-col w-full` } />
        </main>

    </>;
}
export default Layout
