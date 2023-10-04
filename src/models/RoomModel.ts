import db from '../db/db'
import { DataTypes, Model } from "sequelize";
import { IRoom } from "../types/models";
import { StudioModel } from "./StudioModel";
import { ImageModel } from './ImageModel';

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
StudioModel.hasMany( RoomModel, { foreignKey: 'studioId', onDelete: 'CASCADE', onUpdate: 'CASCADE', } )
RoomModel.belongsTo( StudioModel, { foreignKey: 'studioId', } )

StudioModel.hasOne( ImageModel, { foreignKey: 'imageId', onDelete: 'CASCADE', onUpdate: 'CASCADE' } )
ImageModel.belongsTo( StudioModel, { foreignKey: 'imageId' } )

