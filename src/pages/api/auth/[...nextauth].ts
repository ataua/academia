import NextAuth, { NextAuthOptions, User } from "next-auth"
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials"
import { env } from 'process'
import api from "@/lib/axios";
import Err from "@/lib/err";
import db from "@/db/db";
import SequelizeAdapter from "@auth/sequelize-adapter";
import { UserModel } from "@/models/UserModel";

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
                    const user = await api.post( '/users/email', {
                        email: credentials?.email,
                        password: credentials?.password
                    } );
                    if ( !user ) {
                        return null
                    }
                    const { id, name, email, imageId } = user.data
                    let image = null
                    if ( imageId ) {
                        api.get( `/users/${ id }/image`, {} )
                            .then( ( { data } ) => {
                                image = data.src
                            } )
                    }
                    return ( {
                        id,
                        name,
                        email,
                        image
                    } as User )
                } catch ( error: any ) {
                    if ( error.response.status === 401 || error.response.status === 404 ) {
                        return null
                    } else {
                        throw new Err( 500, error )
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
    // database: db,
    adapter: SequelizeAdapter( db, {
        // models: {
        //     User: {
        //         id: '',
        //         email: '',
        //         emailverified: '',
        //         name: '',
        //         image: '',
        //     },
        //     Account: {
        //         userId: '',
        //         type: '',
        //     },
        //     Session: {
        //         sessionToken: '',
        //         userId: '',
        //         expires: '',
        //     },
        //     VerificationToken: {
        //         identifier: '',
        //         expires: '',
        //         token: '',
        //     },
        // }
    } ),
}
export default NextAuth( authOptions )
