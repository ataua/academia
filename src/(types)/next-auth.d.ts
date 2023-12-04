import NextAuth, { DefaultSession, DefaultUser } from "next-auth"
import { JWT, DefaultJWT } from "next-auth/jwt"
import { IRole } from "./models";

declare module "next-auth" {
    /**
     * Returned by `useSession`, `getSession` and received as a prop on the `SessionProvider` React Context
     */
    interface Session extends DefaultSession {
        user: {
            id: string;
            role: IRole;
        } & DefaultSession[ "user" ];
        accessToken?: string;
    }

    interface User extends DefaultUser {
        id: string;
        role: IRole;
        accessToken?: string
    }
}

declare module "next-auth/jwt" {
    /** Returned by the `jwt` callback and `getToken`, when using JWT sessions */
    interface JWT extends DefaultJWT {
        id: string;
        role: IRole;
        accessToken?: string
    }
}
