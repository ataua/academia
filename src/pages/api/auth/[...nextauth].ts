import NextAuth, {NextAuthOptions, User} from "next-auth"
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials"
import { env } from 'process'
import { getUserByEmailAndPassword } from '@/repositories/UserRepository'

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
            authorize: async ( credentials, req ) => {
                try {
                    const user = await getUserByEmailAndPassword(credentials!.email, credentials!.password);
                    console.log( user )
                    return user as unknown as User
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
    callbacks: {
        jwt: async ( { token, user } ) => {
            if ( user ) {
                token.id = user.id;
            }

            return token;
        },
    },
    secret: "jwttoken",
    jwt: {
        secret: "jwttoken",
    }
}
export default NextAuth( authOptions )
