import { useSession } from 'next-auth/react';
import { Suspense } from 'react';
import useSWR from 'swr';
import Loading from '../Loading';

const Calendario = () => {
    const { data: session } = useSession();
    const { data: events, isLoading, error } = useSWR( null, () => {
        const response = fetch( `/api/v1/users/${ session?.user?.id }/events` )
            .then( data => data.json() )
            .then( events => {
                console.log( events )
            } )
    } )

    return (
        <Suspense fallback={ <Loading /> }>
            <h1>Calendário</h1>
            <div>
                {/* gerar calendário semanal */ }
                <pre>{ JSON.stringify( events, null, 2 ) }</pre>

            </div>
        </Suspense>
    )
}
export default Calendario
