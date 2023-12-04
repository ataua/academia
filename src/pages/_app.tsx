import '@/styles/globals.css'

import { SessionProvider, useSession } from "next-auth/react";
import { AppProps } from "next/app";

import UserContext from '@/(context)/UserContext';
import ToasterContext from '@/(context)/ToasterContext';

import Head from 'next/head';
import Header from "@/(components)/Header";
import Footer from '@/(components)/Footer';

const MyApp = ( { Component, pageProps: { session, ...pageProps } }: AppProps ) => {

    return (
        <>
            <Head>
                <title>Agendamento Yoga</title>
                <link rel="shortcut icon" href="/assets/images/favicon.ico" />
                <meta name="google-site-verification" content="ZH0V0rSqJZGH3yixn1DHUqM8Q1EhI0lZMEEXxISzCDk" />
                <meta name='description' content='Agendamento de aulas e eventos na Casa de Elo e Yoga Mudras.' />
                <meta name='keywords' content='agendamento, yoga, mudras, aulas, eventos, casadeelo' />
                <meta name='creator' content='Atauã Pinali Doederlein <ataua.doederlein@gmail.com>' />
                <meta name='viewport' content='width=device-width, initial-scale=1.0, minimum-scale=1.0, maximum-scale=1.0, user-scalable=no' />
            </Head>
            <SessionProvider session={ session }>
                <UserContext>
                    <ToasterContext>
                        <Header />
                        <main className='flex flex-col justify-start items-center h-full max-w-[960px] m-auto py-8'>
                            <Component { ...pageProps } />
                        </main>
                        <Footer />
                    </ToasterContext>
                </UserContext>
            </SessionProvider>
        </>
    );
}

export default MyApp;
