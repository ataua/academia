import Err from "@/lib/err";
import { NextApiRequest, NextApiResponse } from "next";
import { getSession } from "next-auth/react";
import { NextResponse } from "next/server";

const checkRole = async ( role: 'user' | 'instructor' | 'admin', req: NextApiRequest, res: NextApiResponse ) => {
    try {
        const session = await getSession( { req } )

        const isGest = !session || !session?.user.role
        if ( isGest ) throw new Err( 401, "Não autenticado" )

        const isUser = role === 'user' && !!session?.user.role
        const isAdmin = role === 'admin' && session?.user.role === "admin";
        const isInstructor = role === 'instructor' && ( session?.user.role === "instructor1" || session?.user.role === "instructor2" || session?.user.role === "admin" )

        let isAuthorized = isAdmin || isInstructor || isUser
        if ( !isAuthorized ) throw new Err( 403, "Não autorizado" )
        return NextResponse.next()

    } catch ( error: any ) {
        throw new Err( error?.code || 500, error?.message || error )
    }
}

export default checkRole
