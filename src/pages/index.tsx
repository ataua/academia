import Loading from '@/(components)/Loading';
import Welcome from '@/(components)/Welcome';
import { Suspense } from 'react';
import { useSession } from 'next-auth/react';
import Home from '@/(components)/Home';

const Main = () => {
    const { data: session, status } = useSession()

    return (
        <Suspense fallback={ < Loading className='m-auto' /> } >
            { status === 'loading'
                ? <Loading className='m-auto' />
                : session?.user?.id
                    ? <Home />
                    : <Welcome />
            }
        </Suspense >
    )

}

export default Main
