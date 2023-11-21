import db from '@/(models)/db'
import { DataTypes, Model } from "sequelize";
import { RoomModel } from '@/(models)/RoomModel';
import { InstructorModel } from '@/(models)/InstructorModel';
import { IInstructorRoom } from '@/(types)/models';

const { INTEGER, UUID } = DataTypes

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
RoomModel.belongsToMany( InstructorModel, { through: InstructorRoomModel, foreignKey: 'roomId', } )
