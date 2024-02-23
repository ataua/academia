import db from "@/(models)/db";
import { IImage } from "@/(types)/models";
import { DataTypes, Model } from "sequelize";
import { UserModel } from "@/(models)/UserModel";
import { StudioModel } from "@/(models)/StudioModel";
import { RoomModel } from "@/(models)/RoomModel";
import { EventModel } from "@/(models)/EventModel";

const { INTEGER, STRING, BLOB } = DataTypes

export const ImageModel = db.define<Model<IImage>>( 'images', {
    id: {
        type: INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    name: {
        type: STRING( 191 ),
        allowNull: false,
    },
    data: {
        type: BLOB,
        allowNull: false,
    },
} )

UserModel.belongsTo( ImageModel, { foreignKey: 'imageId', as: 'image', onDelete: 'SET NULL', onUpdate: 'CASCADE' } )

StudioModel.belongsTo( ImageModel, { foreignKey: 'imageId', as: 'image', onDelete: 'SET NULL', onUpdate: 'CASCADE' } )

RoomModel.belongsTo( ImageModel, { foreignKey: 'imageId', as: 'image', onDelete: 'SET NULL', onUpdate: 'CASCADE' } )

EventModel.belongsTo( ImageModel, { foreignKey: 'imageId', as: 'image', onDelete: 'SET NULL', onUpdate: 'CASCADE' } )
