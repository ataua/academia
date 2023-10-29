const Asana = await import( `@public/assets/images/yoga/${ Math.floor( Math.random() * 22 ) + 1 }.png` )
import Loading from '../components/Loading';

import { useUser } from '@/context/UserContext';
import { Suspense } from 'react';

import Welcome from '@/components/Welcome';
import User from '@/components/User';

const log = setTimeout( () => {
    console.log( JSON.stringify( process.env.NEXT_PUBLIC_SECRET, null, 2 ) )
}, 1500 )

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
