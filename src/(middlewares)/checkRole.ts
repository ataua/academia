import Err from "@/(lib)/err";
import { NextApiRequest, NextApiResponse } from "next";
import { getToken } from "next-auth/jwt";
import { GetSessionParams, getSession } from "next-auth/react";
import { NextResponse } from "next/server";

const checkRole = async ( role: 'user' | 'instructor' | 'admin', req: NextApiRequest, res: NextApiResponse ) => {
    try {
        const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET })

        const isGest = !token || !token?.role
        if ( isGest ) throw new Err( 401, "Não autenticado" )

        const isUser = role === 'user' && !!token?.role
        const isAdmin = role === 'admin' && token?.role === "admin";
        const isInstructor = role === 'instructor' && ( token?.role === "instructor1" || token?.role === "instructor2" || token?.role === "admin" )

        let isAuthorized = isAdmin || isInstructor || isUser
        if ( !isAuthorized ) throw new Err( 403, "Não autorizado" )
        return NextResponse.next()

    } catch ( error: any ) {
        throw new Err( error?.code || 500, error?.message || error )
    }
}

export default checkRole
