import { useSession } from 'next-auth/react';
import { Suspense } from 'react';
import useSWR from 'swr';
import Loading from '@/(components)/Loading';
import axios from 'axios';
import type { GetServerSideProps } from 'next'

const Calendar = () => {
    const { data: session } = useSession();
    const { data: events, isLoading, error } = useSWR( `/api/v1/users/${ session?.user?.id }/events`, ( url ) => {
        const response = axios.get( url )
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
