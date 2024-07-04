import checkRole from "@/(middlewares)/checkRole"
import { EventModel } from "@/(models)/EventModel"
import { NextApiRequest, NextApiResponse } from "next"
import { Op } from "sequelize"

const CleanEventsRoute = async (req: NextApiRequest, res: NextApiResponse) => {
    try {
        switch (req.method) {
            case 'POST':
                await checkRole('admin', req, res)
                const { maxDate } = req.body as { maxDate: string }
                const [year, month, day] = maxDate.split('-')
                const start = new Date(parseInt(year), parseInt(month) - 1, parseInt(day))
                start.setHours(23, 59, 59, 999) 
                console.log(start)
                await EventModel.destroy({
                    where: {
                        // definir data de início anterior a start

                        start: { [Op.lt]: start } // verificar UTC Z
                    }
                })
                return res.status(200).json({ message: 'Cleared events' })

            default:
                res.setHeader('Accept', 'POST')
                return res.status(204).end()
        }
    } catch (error: any) {
        return res.status(error.code || error.status || 500).json({ error: error.message })
    }
}

export default CleanEventsRoute