import checkRole from "@/(middlewares)/checkRole"
import { NextApiRequest, NextApiResponse } from "next"
import Err from "@/(lib)/err";
import { UserModel } from "@/(models)/UserModel";
import { StudioModel } from "@/(models)/StudioModel";
import { EventModel } from "@/(models)/EventModel";
import { AttendeeModel } from "@/(models)/AttendeeModel";

export const config = {
    api: {
        responseLimit: '10mb',
    },
}

const ExportDbRoute = async (req: NextApiRequest, res: NextApiResponse) => {
    try {
        switch (req.method) {
            case 'POST':
                await checkRole('admin', req, res)
                const { options } = req.body as { options: string[] }
                if (!options.length) throw new Err(400, "Informe ao menos um parâmetro para exportação.")
                const resultReq = []

                options.includes("users") && resultReq.push(
                    UserModel.findAll({
                        attributes: {
                            exclude: ["password"]
                        },
                        raw: true
                    })
                )

                options.includes("events") && resultReq.push(
                    AttendeeModel.sync().then(() =>
                        EventModel.findAll({
                            include: [{
                                model: UserModel,
                                as: "instructor",
                                attributes: ["name", "lastName"]
                            }, {
                                model: UserModel,
                                as: "eventAttendees",
                                attributes: ["name", "lastName"],
                            }],
                            order: [
                                ["start", "ASC"]
                            ],
                            raw: true,
                        })
                    )
                )

                options.includes("studios") && resultReq.push(
                    StudioModel.findAll({
                        include: ["rooms"],
                        raw: true
                    })
                )

                const result = await Promise.all(resultReq)
                return res.status(200).json(result)
            default:
                res.setHeader('Accept', 'POST')
                return res.status(204).end()
        }
    } catch (error: any) {
        return res.status(error.code || error.status || 500).json({ error: error.message })
    }
}

export default ExportDbRoute
