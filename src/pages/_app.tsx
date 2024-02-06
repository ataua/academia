import '@/styles/globals.css'

import { SessionProvider, useSession } from "next-auth/react";
import { AppProps } from "next/app";

import ToasterContext from '@/(context)/ToasterContext';

import Head from 'next/head';
import Header from "@/(components)/Header";
import Footer from '@/(components)/Footer';
import Menu from '@/(components)/Menu';
import Layout from './layout';
import Loading from '@/(components)/Loading';
import { Suspense } from 'react';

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
                <ToasterContext>

                    <Suspense fallback={ <Loading className='m-auto' /> }>
                        <Layout>
                            <Component { ...pageProps } />
                        </Layout>
                    </Suspense>

                </ToasterContext>
            </SessionProvider >
        </>
    );
}

export default MyApp;
