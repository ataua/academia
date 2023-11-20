import db from "@/(db)/db";
import { IImage } from "@/(types)/models";
import { DataTypes, Model } from "sequelize";
import { UserModel } from "./UserModel";
import { StudioModel } from "./StudioModel";
import { RoomModel } from "./RoomModel";
import { EventModel } from "./EventModel";

const { INTEGER, STRING, BLOB } = DataTypes

export const ImageModel = db.define<Model<IImage>>( 'images', {
    id: {
        type: INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    name: {
        type: STRING,
        allowNull: false,
    },
    data: {
        type: BLOB,
        allowNull: false,
    },
} )

UserModel.belongsTo( ImageModel, { foreignKey: 'imageId', as: 'userImage', onDelete: 'CASCADE', onUpdate: 'CASCADE' } )
StudioModel.belongsTo( ImageModel, { foreignKey: 'imageId', onDelete: 'CASCADE', onUpdate: 'CASCADE' } )
RoomModel.belongsTo( ImageModel, { foreignKey: 'imageId', onDelete: 'CASCADE', onUpdate: 'CASCADE' } )
EventModel.belongsTo( ImageModel, { foreignKey: 'imageId', onDelete: 'CASCADE', onUpdate: 'CASCADE' } )
