import Loading from '@/(components)/Loading';
import Welcome from '@/(components)/Welcome';
import { Suspense } from 'react';
import { useSession } from 'next-auth/react';
import Main from '@/(components)/Main';

const Home = () => {
    const { data: session, status } = useSession()

    return (
        <Suspense fallback={ <Loading /> }>
            { status === 'loading'
                ? <Loading />
                : session?.user?.id
                    ? <Main />
                    : <Welcome />
            }
        </Suspense>
    )

}

export default Home
