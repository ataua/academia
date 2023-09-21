import { NextApiRequest, NextApiResponse } from 'next';

import { IUserAttributes } from '../types/models';
import { createUserService, getUsersService } from '../services/UserService';

export const createUserRoute = async (req: NextApiRequest, res: NextApiResponse) => {
    const userData: IUserAttributes = req.body
    const user = await createUserService( userData )
    return res.status( 201 ).json( { user } )
}

export const getUsersRoute = async (req: NextApiRequest, res: NextApiResponse) => {
    const users = await getUsersService()
    return res.status( 200 ).json( { users } )
}
