import NextAuth, { NextAuthOptions, User } from "next-auth"

// import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials"
import Err from "@/lib/err";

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
                    if ( !credentials?.email || !credentials?.password ) return null
                    const user = await fetch( `${ process.env.NEXT_PUBLIC_API_URL }/users/email/`, {
                        method: "POST",
                        headers: { "Content-Type": "application/json; charset=UTF-8" },
                        body: JSON.stringify( {
                            email: credentials?.email,
                            password: credentials?.password
                        } )
                    } )
                        .then( data => data.json() )
                        .then( userData => {
                            return userData
                        } )
                    if ( !user.id ) {
                        return false
                    }
                    return ( user as User )
                } catch ( error: any ) {
                    return error
                }
            }
        } ),
        // GoogleProvider( { // https://next-auth.js.org/providers/google
        //     clientId: process.env.GOOGLE_CLIENT_ID || '',
        //     clientSecret: process.env.GOOGLE_CLIENT_SECRET || '',
        //     // userinfo: {}
        // } ),
    ],
    secret: process.env.NEXTAUTH_SECRET,
    session: {
        strategy: "jwt",
        maxAge: 30 * 24 * 60 * 60, // 30 days
        updateAge: 10 * 24 * 60 * 60, // 10 days
    },
    jwt: {
        secret: process.env.NEXTAUTH_SECRET,
    },
    callbacks: {
        async session ( { session } ) {
            await fetch( `${ process.env.NEXT_PUBLIC_API_URL }/users/email/`, {
                method: "POST",
                headers: { "Content-Type": "application/json; charset=UTF-8" },
                body: JSON.stringify( {
                    email: session?.user?.email,
                } )
            } )
                .then( data => data.json() )
                .then( userData => {
                    session.user = userData
                } )
            return session
        },
        // async jwt ( { token } ) {
        //     await fetch( `${ process.env.NEXT_PUBLIC_API_URL }/users/email/`, {
        //         method: "POST",
        //         headers: { "Content-Type": "application/json; charset=UTF-8" },
        //         body: JSON.stringify( {
        //             email: token?.email,
        //         } )
        //     } )
        //         .then( data => data.json() )
        //         .then( userData => {
        //             token.user = userData
        //         } )
        //     return token
        // },
    },
}

export default NextAuth( authOptions )
