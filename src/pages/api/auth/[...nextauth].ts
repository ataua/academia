import NextAuth, { NextAuthOptions, User } from "next-auth"

import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials"
import EmailProvider from 'next-auth/providers/email'

export const authOptions: NextAuthOptions = {
    providers: [
        CredentialsProvider( {
            id: "credentials",
            name: "e-mail and password:",
            credentials: {
                email: {
                    label: "Email",
                    type: "email",
                    placeholder: "Email: exemplo@exemplo.com",
                    autocomplete: "email",
                },
                password: {
                    label: "Senha",
                    type: "password",
                    placeholder: "******",
                    autocomplete: "password",
                },
            },

            authorize: async ( credentials, req ) => {
                try {
                    if ( !credentials?.email || !credentials?.password ) return null;

                    const response = await fetch( `${ process.env.NEXT_PUBLIC_API_URL }/users/email/`, {
                        method: "POST",
                        headers: { "Content-Type": "application/json; charset=UTF-8" },
                        body: JSON.stringify( {
                            email: credentials?.email,
                            password: credentials?.password
                        } )
                    } );

                    const userData = await response.json();

                    return userData.id ? userData as User : null;
                } catch ( error ) {
                    console.log( error )
                    return null;
                }
            }
        } ),
        // GoogleProvider( { // https://next-auth.js.org/providers/google
        //     clientId: process.env.GOOGLE_CLIENT_ID || '',
        //     clientSecret: process.env.GOOGLE_CLIENT_SECRET || '',
        //     // userinfo: {}
        // } ),
        // EmailProvider( { // https://next-auth.js.org/providers/email
        //     server: {
        //         host: process.env.SMTP_SERVER_HOST,
        //         port: process.env.SMTP_SERVER_PORT,
        //         secure: true,
        //         auth: {
        //             user: process.env.SMTP_SERVER_USER,
        //             pass: process.env.SMTP_SERVER_PASSWORD
        //         }
        //     },
        //     from: process.env.EMAIL_FROM,
        //     sendVerificationRequest ( {
        //         identifier: email,
        //         url,
        //         provider: { server, from }
        //     } )
        // } )
    ],
    callbacks: {
        async jwt ( { token, user } ) {
            if ( user ) {
                token.role = user.role || 'user'
            }
            return token
        },
        async session ( { session, token } ) {
            if ( session?.user ) {
                session.user.role = token.role || 'user'
            }
            return session
        }
    },
    secret: process.env.NEXTAUTH_SECRET,
    session: {
        strategy: "jwt",
        maxAge: 30 * 24 * 60 * 60, // 30 days
        updateAge: 10 * 24 * 60 * 60, // 10 days
    },
    jwt: {
        secret: process.env.NEXTAUTH_SECRET,
    },
}

export default NextAuth( authOptions )
