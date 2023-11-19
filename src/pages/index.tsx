import Loading from '../(components)/Loading';

import { useUser } from '@/(context)/userctx';
import { Suspense } from 'react';

import Welcome from '@/(components)/Welcome';
import User from '@/(components)/User';

const Home = () => {
    const { user } = useUser()

    return (
        <Suspense fallback={ <Loading /> }>
            { user?.name
                ? <User user={ user } />
                : <Welcome />
            }
        </Suspense>
    )

}

export default Home
