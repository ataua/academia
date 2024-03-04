import NextAuth, { NextAuthOptions, User } from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import { IFullUser } from "@/(types)/models";
import api from "@/(lib)/axios";

// import GoogleProvider from "next-auth/providers/google";

// import EmailProvider from 'next-auth/providers/email'
// import SequelizeAdapter, { models } from "@auth/sequelize-adapter";
// import db from "@/(models)/db";
// import { UserModel } from "@/(models)/UserModel";
// import { createTransport } from 'nodemailer'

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

                    const response = await api.client.post( `/users/email/`, {
                        email: credentials?.email,
                        password: credentials?.password
                    } );

                    const userData: IFullUser = response.data;
                    delete userData.password;

                    if ( userData.id ) {
                        return userData
                    }
                    return null
                } catch ( error ) {
                    return null;
                }
            }
        } ),
        // GoogleProvider( { // https://next-auth.js.org/providers/google
        //     id: 'google-login',
        //     clientId: process.env.GOOGLE_CLIENT_ID || '',
        //     clientSecret: process.env.GOOGLE_CLIENT_SECRET || '',
        //     // userinfo: {}
        // } ),
        // EmailProvider( { // https://next-auth.js.org/providers/email
        // id: 'email-login
        // server: process.env.SMTP_SERVER,
        // from: process.env.EMAIL_FROM,
        // sendVerificationRequest: async ( {
        //     identifier: email,
        //     url,
        //     provider: { from }
        // } ) => {
        //     const { host } = new URL( process.env.SMTP_SERVER! )
        //     const transport = createTransport( { host } )
        //     await transport.sendMail( {
        //         to: email,
        //         from,
        //         subject: 'Confirmação de e-mail',
        //         html: `<a href="${ url }">Confirmar e-mail</a>`,
        //         text: `Confirme seu e-mail: ${ url }`
        //     } )
        // }
        // } )
    ],
    // adapter: SequelizeAdapter(
    //     db,
    //         {
    //     models: {
    //         User: UserModel
    //     }
    // }
    // ),
    callbacks: {
        jwt: async ( { token, user, account, trigger, session } ) => {
            if ( trigger === "update" ) {
                return {
                    ...token,
                    ...session.user
                }
            }
            return {
                ...token,
                ...user,
                ...account
            }
        },
        session: async ( { session, token } ) => {
            session.user = token as IFullUser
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
