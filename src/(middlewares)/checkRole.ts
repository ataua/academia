import Err from "@/lib/err";
import { NextApiRequest, NextApiResponse } from "next";
import { getSession } from "next-auth/react";

const checkRole = async ( role: 'user' | 'instructor' | 'admin', req: NextApiRequest, res: NextApiResponse ) => {
    const session = await getSession( { req } )
    let isAuthorized = false

    const isAdmin = role === 'admin' && session?.user?.role === "admin";
    const isInstructor = role === 'instructor' && ( session?.user?.role === "instructor" || session?.user?.role === "admin" )
    const isUser = role === 'user' && !!session?.user?.role
    if ( isAdmin || isInstructor || isUser ) isAuthorized = true

    if ( !session ) throw new Err( 401, "Unauthenticated" )
    if ( !isAuthorized ) throw new Err( 403, "Unauthorized" )
    return res
    // if ( !session ) return res.status( 401 ).json( { message: "Unauthenticated" } )
    // if ( !isAuthorized ) return res.status( 403 ).json( { message: "Unauthorized" } )

}

export default checkRole
