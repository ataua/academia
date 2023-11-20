import { AttendeeModel } from "@/(db)/models/AttendeeModel";
import { EventModel } from "@/(db)/models/EventModel";
import { InstructorModel } from "@/(db)/models/InstructorModel";
import { InstructorRoomModel } from "@/(db)/models/InstructorRoomModel";
import { RoomModel } from "@/(db)/models/RoomModel";
import { ScheduleModel } from "@/(db)/models/ScheduleModel";
import { StudioModel } from "@/(db)/models/StudioModel";
import { UserModel } from "@/(db)/models/UserModel";
import { ImageModel } from "@/(db)/models/ImageModel";
import { NextApiRequest, NextApiResponse } from "next";

const UpdateDbRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        await UserModel.drop( { cascade: true } )
        await StudioModel.drop( { cascade: true } )
        await RoomModel.drop( { cascade: true } )
        await InstructorModel.drop( { cascade: true } )
        await InstructorRoomModel.drop( { cascade: true } )
        await EventModel.drop( { cascade: true } )
        await AttendeeModel.drop( { cascade: true } )
        await ScheduleModel.drop( { cascade: true } )
        await ImageModel.drop( { cascade: true } )

        await ImageModel.sync( { alter: true } )
        await UserModel.sync( { alter: true } )
        await StudioModel.sync( { alter: true } )
        await RoomModel.sync( { alter: true } )
        await InstructorModel.sync( { alter: true } )
        await InstructorRoomModel.sync( { alter: true } )
        await EventModel.sync( { alter: true } )
        await AttendeeModel.sync( { alter: true } )
        await ScheduleModel.sync( { alter: true } )

        return res.status( 200 ).json( { message: "Database (re)created" } )

    } catch ( error: any ) {
        return res.status( error.code ?? 500 ).json( error.message )
    }
}

export default UpdateDbRoute
