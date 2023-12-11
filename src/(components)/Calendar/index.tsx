import { useSession } from 'next-auth/react';
import { Suspense } from 'react';
import useSWR from 'swr';
import Loading from '@/(components)/Loading';
import type { GetServerSideProps } from 'next'
import api from '@/(lib)/axios';

const Calendar = () => {
    const { data: session } = useSession();
    const { data: events, isLoading, error } = useSWR( `/users/${ session?.user?.id }/events`, ( url ) => {
        const response = api.client.get( url )
            .then( ( { data } ) => {
                console.log( data )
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
export default Calendar
