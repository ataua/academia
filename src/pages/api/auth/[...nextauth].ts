import NextAuth from "next-auth"
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials"
import {env} from 'process'

export const authOptions = {
    // Configure one or more authentication providers
    providers: [
        CredentialsProvider( {
            name: "testCredentials",
            credentials: {
                email: {
                    label: "Email",
                    type: "email",
                    placeholder: "ab@cde.fgh"
                },
                password: {
                    label: "Password",
                    type: "password",
                    placeholder: "12345678"
                }
            },
            async authorize ( credentials ) {
                console.log( credentials )
                //   await api.post('/signin', credentials) etc
                return {
                    id: "XXXXXXXXXXXXX",
                    name: "test",
                    email: "test.email.com.br",
                    image: "YYYYYYYYYYYYYY"
                }
            }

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
    secret: env.SECRET || ''
}
export default NextAuth( authOptions )
