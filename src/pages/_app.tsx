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

                    <Header
                        className='pb-[4px] bg-gradient-to-br from-b1 to-slate-400 z-10 fixed top-0'
                    />


                    <div
                        className="flex h-full relative overflow-auto"
                    >
                        <Menu
                            className='py-4 bg-a1 w-[280px] overflow-y-auto sticky top-0 bottom-0'
                        />

                        <div className={ `flex flex-col flex-grow overflow-y-auto h-fit ${ session?.user?.id ? 'w-full ml-[280px]' : 'w-screen' }` }>
                            <main className={ `justify-center items-center min-h-full m-auto py-8 px-4 w-full max-w-[1080px]` }>
                                <pre>{ JSON.stringify( session?.user, null, 2 ) }</pre>
                                {/* <div className="max-w-[1080px] m-auto"> */ }
                                <Component { ...pageProps } />
                                {/* </div> */ }
                            </main>
                            <Footer className={ `flex flex-col ` } />

                        </div>
                    </div>

                </ToasterContext>
            </SessionProvider >
        </>
    );
}

export default MyApp;
