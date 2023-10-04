import db from '../db/db'
import { DataTypes, Model } from "sequelize";
import { IInstructorRoom } from "../types/models";
import { RoomModel } from './RoomModel';
import { InstructorModel } from './InstructorModel';

const { INTEGER, UUID, BOOLEAN } = DataTypes

export const InstructorRoomModel = db.define<Model<IInstructorRoom>>( 'instructors_rooms',
    {
        instructorId: {
            type: UUID,
            allowNull: false,
        },
        roomId: {
            type: INTEGER,
            allowNull: false,
        }
    },
    {
        timestamps: true
    }
)
InstructorModel.belongsToMany( RoomModel, { through: InstructorRoomModel, foreignKey: 'instructorId', } )
RoomModel.belongsToMany( InstructorModel, { through: InstructorRoomModel, foreignKey: 'roomId', })
