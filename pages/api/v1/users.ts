import type { NextApiRequest, NextApiResponse } from 'next'
const environment = process.env.NODE_ENV

const UsersRoute = (req: NextApiRequest, res: NextApiResponse) => {
    switch (req.method) {
        case 'GET':
            return res.status(200).json({ message: 'GET' })

        case 'POST':
            const userData = req.body
            console.log(userData)
            return res.status(200).json({ message: 'POST', userData })

        case 'PUT':
            return res.status(200).json({ message: 'PUT' })

        case 'PATCH':
            return res.status(200).json({ message: 'PATCH' })

        case 'DELETE':
            return res.status(204).json({ message: 'DELETE' })

        default:
            return res.status(405).json({ message: 'Method not allowed' })
    }
}

export default UsersRoute
