import NextAuth, { DefaultSession } from "next-auth"
import { JWT } from "next-auth/jwt"
import { is } from '../../.next/static/chunks/main';

declare module "next-auth" {
    /**
     * Returned by `useSession`, `getSession` and received as a prop on the `SessionProvider` React Context
     */
    interface Session {
        user: {
            id: string;
            isAdmin: boolean;
            isInstructor: boolean;
        } & DefaultSession[ "user" ]
    }
}

declare module "next-auth/jwt" {
    /** Returned by the `jwt` callback and `getToken`, when using JWT sessions */
    interface JWT {
        /** OpenID ID Token */
        id?: string;
        name?: string;
        imageId?: number;
        lastName?: string;
        email?: string;
        whatsapp?: string;
        password?: string;
        isAdmin?: boolean;
        isInstructor?: boolean;
        description?: string;
        createdAt?: Date;
        updatedAt?: Date;
    }
}
