import NextAuth, { NextAuthOptions, User } from "next-auth"
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials"
import { env } from 'process'
import { createUser, getUserByEmailAndPassword } from '@/repositories/UserRepository'
import { useUser } from '../../../context/UserContext';
import { useRouter } from "next/navigation";
import api from "@/lib/axios";

export const authOptions: NextAuthOptions = {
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
            authorize: async ( credentials: { email: string, password: string }, req ) => {
                try {
                    const user = await api.post( '/users/emailandpassword',{
                        email: credentials.email,
                        password: credentials.password
                    } );
                    if ( user ) {
                        console.log( user )
                        return user as unknown as User
                    } else {
                        // redirect to '/logon'
                        window.location.href = "/logon";
                        // const user = await createUser( {
                        //     name: 'Novo Usuário',
                        //     email: credentials.email,
                        //     password: credentials.password
                        // } );
                        // console.log( user )
                        // return user as unknown as User
                    }

                } catch ( error: any ) {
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
    ],
    secret: env.NEXTAUTH_SECRET,
    session: {
        strategy: "jwt"
    },
    jwt: {

    }
}
export default NextAuth( authOptions )
