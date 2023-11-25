import checkRole from "@/(middlewares)/checkRole";
import { AttendeeModel } from "@/(models)/AttendeeModel";
import { EventModel } from "@/(models)/EventModel";
import { ImageModel } from "@/(models)/ImageModel";
import { InstructorModel } from "@/(models)/InstructorModel";
import { InstructorRoomModel } from "@/(models)/InstructorRoomModel";
import { RoomModel } from "@/(models)/RoomModel";
import { ScheduleModel } from "@/(models)/ScheduleModel";
import { StudioModel } from "@/(models)/StudioModel";
import { UserModel } from "@/(models)/UserModel";
import { NextApiRequest, NextApiResponse } from "next";

const UpdateDbRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        checkRole( 'admin', req, res )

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
        return res.status( error?.code || 500 ).json( error?.message || error )
    }
}

export default UpdateDbRoute
