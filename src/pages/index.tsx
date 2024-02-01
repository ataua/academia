import Loading from '@/(components)/Loading';
import Welcome from '@/(components)/Welcome';
import { Suspense } from 'react';
import { useSession } from 'next-auth/react';
import Home from '@/(components)/Home';

const Main = () => {
    const { data: session, status } = useSession()

    return (
        <Suspense fallback={ < Loading /> } >
            { status === 'loading'
                ? <Loading />
                : session?.user?.id
                    ? <Home />
                    : <Welcome />
            }
        </Suspense >
    )

}

export default Main
