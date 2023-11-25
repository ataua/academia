import { AttendeeModel } from "@/(models)/AttendeeModel";
import { EventModel } from "@/(models)/EventModel";
import { InstructorModel } from "@/(models)/InstructorModel";
import { InstructorRoomModel } from "@/(models)/InstructorRoomModel";
import { RoomModel } from "@/(models)/RoomModel";
import { ScheduleModel } from "@/(models)/ScheduleModel";
import { StudioModel } from "@/(models)/StudioModel";
import { UserModel } from "@/(models)/UserModel";
import { ImageModel } from "@/(models)//ImageModel";
import { NextApiRequest, NextApiResponse } from "next";
import checkRole from "@/(middlewares)/checkRole";

const UpdateDbRoute = async ( req: NextApiRequest, res: NextApiResponse ) => {
    try {
        checkRole( 'admin', req, res )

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
        return res.status( error?.code || 500 ).json( error?.message || error )
    }
}

export default UpdateDbRoute
