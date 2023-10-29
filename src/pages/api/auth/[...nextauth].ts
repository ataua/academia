import NextAuth, { NextAuthOptions, User } from "next-auth"

// import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials"
import Err from "@/lib/err";

console.log( process.env.NEXT_PUBLIC_SECRET )

export const authOptions: NextAuthOptions = {
    providers: [
        CredentialsProvider( {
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
                    autocomplete: "current-password",
                },
            },
            authorize: async ( credentials, req ) => {
                try {
                    if ( !credentials?.email || !credentials?.password ) return null
                    const user = await fetch( `${ process.env.NEXT_PUBLIC_API_URL }/users/email`, {
                        method: "POST",
                        headers: { "Content-Type": "application/json; charset=UTF-8" },
                        body: JSON.stringify( {
                            email: credentials?.email,
                            password: credentials?.password
                        } )
                    } )
                        .then( data => data.json() )
                        .then( userData => {
                            // console.log( JSON.stringify( userData ) )
                            return userData
                        } )
                    if ( !user ) {
                        return null
                    }
                    return ( user as User )
                } catch ( error: any ) {
                    return error
                }
            }
        } ),
        // GoogleProvider( { // https://next-auth.js.org/providers/google
        //     clientId: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || '',
        //     clientSecret: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_SECRET || '',
        //     // userinfo: {}
        // } ),
    ],
    secret: process.env.NEXT_PUBLIC_SECRET,
    session: {
        strategy: "jwt",
        maxAge: 30 * 24 * 60 * 60, // 30 days
        updateAge: 10 * 24 * 60 * 60, // 10 days
    },
    callbacks: {
        async jwt ( { token } ) {
            await fetch( `${ process.env.NEXT_PUBLIC_API_URL }/users/email`, {
                method: "POST",
                headers: { "Content-Type": "application/json; charset=UTF-8" },
                body: JSON.stringify( {
                    email: token?.email,
                } )
            } )
                .then( data => data.json() )
                .then( userData => {
                    token.user = userData
                } )
            console.log( "\ntoken: ", token )
            return token
        },
    },
}

export default NextAuth( authOptions )
