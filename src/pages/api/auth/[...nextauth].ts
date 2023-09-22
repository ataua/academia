import NextAuth from "next-auth"
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials"
import { env } from 'process'
import { getUserByEmailAndPassword } from '@/repositories/UserRepository'

export const authOptions = {
    // Configure one or more authentication providers
    providers: [
        CredentialsProvider( {
            name: "Login com e-mail e senha:",
            credentials: {
                email: {
                    label: "Email",
                    type: "email",
                    placeholder: "Email: exemplo@exemplo.com",
                },
                password: {
                    label: "Senha",
                    type: "password",
                    placeholder: "******"
                },
            },
            authorize: async ( credentials, req ) => {
                try {
                    const user = await getUserByEmailAndPassword( credentials!.email, credentials!.password );

                    if ( user ) {
                        return user;
                    } else {
                        return null;
                    }
                } catch ( error ) {
                    throw new error;
                }
            },
        } ),
        GoogleProvider( { // https://next-auth.js.org/providers/google
            clientId: env.GOOGLE_CLIENT_ID || '',
            clientSecret: env.GOOGLE_CLIENT_SECRET || '',
            authorization: {
                params: {
                    prompt: "consent",
                    access_type: "offline",
                    response_type: "code"
                }
            }
        } ),
        // ...add more providers here
    ],
    callbacks: {
        jwt: async ( { token, user } ) => {
            if ( user ) {
                token.id = user.id;
            }

            return token;
        },
        session: ( { session, token } ) => {
            if ( token ) {
                session.id = token.id;
            }
            return session;
        },
    },
    secret: "jwttoken",
    jwt: {
        secret: "jwttoken",
    }
}
export default NextAuth( authOptions )
