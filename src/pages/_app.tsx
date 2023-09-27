import '../styles/globals.css'
import Head from 'next/head';

import { SessionProvider } from "next-auth/react";
import { AppProps } from "next/app";
import Header from "../components/Header";

function MyApp ( { Component, pageProps: { session, ...pageProps } }: AppProps ) {
    return (
        <>
            <Head>
                <title>Agendamento Yoga</title>
                <meta name='description' content='Agendamento de aulas e eventos na Casa de Elo e Yoga Mudras.' />
                <meta name='keywords' content='agendamento, yoga, mudras, aulas, eventos, casadeelo' />
                <meta name='creator' content='Atauã Pinali Doederlein <ataua.doederlein@gmail.com>' />
                <meta name='viewport' content='width=device-width, initial-scale=1.0, minimum-scale=1.0, maximum-scale=1.0, user-scale=no' />
            </Head>
            <SessionProvider session={ session }>
                <Header />
                <Component { ...pageProps } />
            </SessionProvider>
        </>
    );
}

export default MyApp;
