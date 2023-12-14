import Loading from '@/(components)/Loading';
import Welcome from '@/(components)/Welcome';
import User from '@/(components)/User';
import { Suspense } from 'react';
import { useSession } from 'next-auth/react';
import { IFullUser } from '@/(types)/models';

const Home = () => {
    const { data: session, status } = useSession()

    return (
        <Suspense fallback={ <Loading /> }>
            { status === 'loading'
                ? <Loading />
                : session?.user?.id
                    ? <User user={ session?.user as IFullUser } />
                    : <Welcome />
            }
        </Suspense>
    )

}

export default Home
