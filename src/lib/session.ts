import { authOptions } from "@/pages/api/auth/[...nextauth]";
import { NextApiRequest, NextApiResponse } from "next";
import { getServerSession } from "next-auth";

export const checkSession = async ( req: NextApiRequest, res: NextApiResponse ) => {
    const session = await getServerSession( req, res, authOptions )
    return !!session
}

export const getRoles = async ( req: NextApiRequest, res: NextApiResponse ) => {
    const session = await getServerSession( req, res, authOptions )
    const user = session?.user
    return {
        //@ts-ignore
        isAdmin: user?.isAdmin,
        //@ts-ignore
        isInstructor: user?.isInstructor
    }
}
