import NextAuth, { NextAuthOptions, User } from "next-auth"
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials"
import { env } from 'process'
import Err from "@/lib/err";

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
                    const user = await fetch( `${ env.API_URL }/users/email`, {
                        method: "POST",
                        headers: { "Content-Type": "application/json; charset=UTF-8" },
                        body: JSON.stringify( {
                            email: credentials?.email,
                            password: credentials?.password
                        } )
                    } ).then( user => user.json() )
                    if ( !user ) {
                        return null
                    }
                    let image = null
                    if ( user?.imageId ) {
                        await fetch( `${ env.API_URL }/users/${ user?.imageId }/image` )
                            .then( data => data.json() )
                            .then( ( { data } ) => {
                                image = data.src
                            } )
                    }
                    return ( {
                        name: user.name,
                        email: user.email,
                        image
                    } as User )
                } catch ( error: any ) {
                    if ( error?.response?.status === 401 || error?.response?.status === 404 ) {
                        return null
                    } else {
                        throw new Err( error.response.status ?? error.code ?? 500, error )
                    };
                }
            }
        } ),
        GoogleProvider( { // https://next-auth.js.org/providers/google
            clientId: env.GOOGLE_CLIENT_ID || '',
            clientSecret: env.GOOGLE_CLIENT_SECRET || '',
        } ),
    ],
    pages: {
        newUser: "/auth/newuser",
    },
    secret: env.NEXTAUTH_SECRET,
    session: {
        strategy: "jwt",
        maxAge: 30 * 24 * 60 * 60, // 30 days
        updateAge: 10 * 24 * 60 * 60, // 10 days
    },
    callbacks: {
        //@ts-ignore
        async session ( { session } ) {
            if ( !!session.user.id ) return session
            const user = await fetch( `${ env.API_URL }/users/email`, {
                method: "POST",
                headers: { "Content-Type": "application/json; charset=UTF-8" },
                body: JSON.stringify( {
                    email: session.user?.email,
                } )
            } )
                .then( data => data.json() )
            if ( !user ) {
                console.log( session )
                // TODO: createUser com name, email e image
                return null
            }
            if ( user.imageId && !user.image ) {
                await fetch( `${ env.API_URL }/users/${ user.imageId }/image` )
                    .then( data => data.json() )
                    .then( ( { data } ) => {
                        session.user.image = data.src
                    } )
            }
            return ( {
                ...session,
                user: {
                    ...session.user,
                    id: user.id,
                    isAdmin: user.isAdmin,
                    isInstructor: user.isInstructor,
                }
            } )

        },
        async jwt ( { token, user, account, profile } ) {
            console.log( token, user, account, profile )

            if ( user ) {
                token.id = user.id
                // token.isAdmin = user.isAdmin
                // token.isInstructor = user.isInstructor
            }
            return token
        }
    },
    theme: {
        colorScheme: "auto",
        brandColor: "#0E68A7", // Hex color code
        logo: "/public/assets/images/om.jpg", // Absolute URL to image
        buttonText: "white" // Hex color code
    }
}

export default NextAuth( authOptions )
