const Asana = await import( `@public/assets/images/yoga/${ Math.floor( Math.random() * 22 ) + 1 }.png` )
import Loading from '../components/Loading';

import { useUser } from '@/context/UserContext';
import { Suspense, useEffect } from 'react';

import Welcome from '@/components/Welcome';
import User from '@/components/Usuario';
import { useSession } from 'next-auth/react';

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
