import { AttendeeModel } from "@/models/AttenddeModel";
import { EventModel } from "@/models/EventModel";
import { InstructorModel } from "@/models/InstructorModel";
import { RoomModel } from "@/models/RoomModel";
import { ScheduleModel } from "@/models/ScheduleModel";
import { StudioModel } from "@/models/StudioModel";
import { UserModel } from "@/models/UserModel";
import { NextApiRequest, NextApiResponse } from "next";

const CreateDbRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        await UserModel.sync()
        await StudioModel.sync()
        await RoomModel.sync()
        await InstructorModel.sync()
        await EventModel.sync()
        await AttendeeModel.sync()
        await ScheduleModel.sync()

        return res.status( 200 ).json( { message: "Database created" } )

    } catch ( error ) {
        throw error
    }

}
export default CreateDbRoute
