import type { NextApiRequest, NextApiResponse } from 'next'
const environment = process.env.NODE_ENV

const UsersRoute = (req: NextApiRequest, res: NextApiResponse) => {

    console.log('hello')
    return res.status(200).json({ message: 'hello' })

}

export default UsersRoute
