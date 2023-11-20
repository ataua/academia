import { AttendeeModel } from "@/(db)/models/AttendeeModel";
import { EventModel } from "@/(db)/models/EventModel";
import { ImageModel } from "@/(db)/models/ImageModel";
import { InstructorModel } from "@/(db)/models/InstructorModel";
import { InstructorRoomModel } from "@/(db)/models/InstructorRoomModel";
import { RoomModel } from "@/(db)/models/RoomModel";
import { ScheduleModel } from "@/(db)/models/ScheduleModel";
import { StudioModel } from "@/(db)/models/StudioModel";
import { UserModel } from "@/(db)/models/UserModel";
import { NextApiRequest, NextApiResponse } from "next";

const UpdateDbRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        await ImageModel.sync( { alter: true, force: false } )
        await UserModel.sync( { alter: true, force: false } )
        await StudioModel.sync( { alter: true, force: false } )
        await RoomModel.sync( { alter: true, force: false } )
        await InstructorModel.sync( { alter: true, force: false } )
        await InstructorRoomModel.sync( { alter: true, force: false } )
        await EventModel.sync( { alter: true, force: false } )
        await ScheduleModel.sync( { alter: true, force: false } )
        await AttendeeModel.sync( { alter: true, force: false } )

        return res.status( 200 ).json( { message: "Database updated" } )

    } catch ( error: any ) {
        return res.status( error.code ?? 500 ).json( error.message )
    }
}

export default UpdateDbRoute
