import { IRoom } from '@/(types)/models';
import db from '@/(db)/db'
import { DataTypes, Model } from "sequelize";
import { StudioModel } from '@/(db)/models/StudioModel';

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


