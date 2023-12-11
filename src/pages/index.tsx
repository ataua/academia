import Loading from '@/(components)/Loading';
import Welcome from '@/(components)/Welcome';
import User from '@/(components)/User';
import { Suspense } from 'react';
import { useSession } from 'next-auth/react';
import { IFullUser } from '@/(types)/models';

const Home = () => {
    const { data: session } = useSession()

    return (
        <Suspense fallback={ <Loading /> }>
            <pre>{ JSON.stringify( session?.user, null, 2 ) }</pre>
            { session?.user?.id
                ? <User user={ session?.user as IFullUser } />
                : <Welcome />
            }
        </Suspense>
    )

}

export default Home
