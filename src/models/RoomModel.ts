import db from '../db/db'
import { DataTypes, Model } from "sequelize";
import { IRoom } from "../types/models";
import { StudioModel } from "./StudioModel";

const { INTEGER, STRING } = DataTypes

export const RoomModel = db.define<Model<IRoom>>( 'rooms', {
    id: {
        type: INTEGER,
        primaryKey: true,
        allowNull: false,
        autoIncrement: true,
    },
    name: {
        type: STRING,
        allowNull: false,
    },
    studio_id: {
        type: INTEGER,
        allowNull: false,
    },
    capacity: {
        type: INTEGER,
        allowNull: false,
    }
},{
    timestamps: false,
})
StudioModel.hasMany( RoomModel, { foreignKey: 'studio_id', } )
RoomModel.belongsTo( StudioModel )

await StudioModel.sync()
await RoomModel.sync()
