import '@/styles/globals.css'

import { SessionProvider, useSession } from "next-auth/react";
import { AppProps } from "next/app";

import ToasterContext from '@/(context)/ToasterContext';

import Head from 'next/head';
import Header from "@/(components)/Header";
import Footer from '@/(components)/Footer';
import Menu from '@/(components)/Menu';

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

                    <Header className='pb-[4px] bg-gradient-to-br from-b1 to-slate-400 z-10 fixed top-0' />

                    <div className="flex h-full relative">
                        <Menu
                            className='py-4 bg-a1 flex-[0_0_280px] overflow-y-auto'
                        />

                        <div className="flex flex-col w-full flex-grow overflow-y-auto">
                            <main className='justify-center items-center h-fit min-h-full m-auto py-8 w-full'>
                                <div className="max-w-[900px] m-auto">
                                    <Component { ...pageProps } />
                                </div>
                                <Footer className='flex flex-col w-full bottom-0' />
                            </main>

                        </div>
                    </div>

                </ToasterContext>
            </SessionProvider >
        </>
    );
}

export default MyApp;
