import NextAuth, { NextAuthOptions, User } from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
// import GoogleProvider from "next-auth/providers/google";
// import EmailProvider from 'next-auth/providers/email'
import { IUser } from "@/(types)/models";
import axios from 'axios';

interface IFullUser extends IUser {
    id: string;
    role: 'user' | 'admin' | 'instructor';
}

export const authOptions: NextAuthOptions = {
    providers: [
        CredentialsProvider( {
            id: "credentials-login",
            name: "e-mail and password:",
            credentials: {
                email: {
                    label: "Email",
                    type: "email",
                    placeholder: "exemplo@email.com",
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
                    if ( !credentials?.email || !credentials?.password ) {
                        return null
                    };

                    const response = await axios.post( `${ process.env.NEXT_PUBLIC_API_URL }/users/email/`, {
                        email: credentials?.email,
                        password: credentials?.password
                    }, {
                        headers: { "Content-Type": "application/json; charset=UTF-8" }
                    } );

                    const userData: IFullUser = response.data;

                    // const data = await fetch( `${ process.env.NEXT_PUBLIC_API_URL }/users/email/`, {
                    //     method: "POST",
                    //     headers: { "Content-Type": "application/json; charset=UTF-8" },
                    //     body: JSON.stringify( {
                    //         email: credentials?.email,
                    //         password: credentials?.password
                    //     } )
                    // } );
                    // const userData: IFullUser = await data.json()

                    if ( userData.id ) {
                        const user: User = {
                            id: userData.id,
                            name: userData.name,
                            email: userData.email,
                            role: userData.role
                        }
                        return user
                    }
                    return null
                } catch ( error ) {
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
        jwt: ( { token, user } ) => {
            console.log( 'jwt', user, token )
            if ( user ) {
                token.role = user.role
            }
            return token
        },
        session: ( { session, token } ) => {
            session.user.role = token.role;
            if ( session?.user ) {
                session.user.role = token.role
            }
            return session
        }
    },
    secret: process.env.NEXTAUTH_SECRET,
    jwt: {
        secret: process.env.NEXTAUTH_SECRET,
    },
    session: {
        strategy: "jwt",
        maxAge: 30 * 24 * 60 * 60, // 30 days
        updateAge: 10 * 24 * 60 * 60, // 10 days
    },
}

export default NextAuth( authOptions )
