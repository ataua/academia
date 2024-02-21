import db from '@/(models)/db'
import { DataTypes, Model } from "sequelize";
import { StudioModel } from "@/(models)/StudioModel";
import { IRoom } from '@/(types)/models';

const { INTEGER, STRING } = DataTypes

export const RoomModel = db.define<Model<IRoom>>( 'rooms', {
    id: {
        type: INTEGER,
        primaryKey: true,
        allowNull: false,
        autoIncrement: true,
    },
    name: {
        type: STRING( 191 ),
        allowNull: false,
    },
    imageId: {
        type: INTEGER,
        allowNull: true,
    },
    studioId: {
        type: INTEGER,
        allowNull: false,
    },
    capacity: {
        type: INTEGER,
        allowNull: false,
    }
}, {
    timestamps: true,
} )
RoomModel.belongsTo( StudioModel, { foreignKey: 'studioId', } )
StudioModel.hasMany( RoomModel, { foreignKey: 'studioId', onDelete: 'CASCADE', onUpdate: 'CASCADE', } )


