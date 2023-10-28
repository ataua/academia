import db from "@/db/db";
import { IImage } from "@/types/models";
import { DataTypes, Model } from "sequelize";
import { UserModel } from "./UserModel";

const { UUID, INTEGER, STRING } = DataTypes

export const ImageModel = db.define<Model<IImage>>( 'images', {
    id: {
        type: INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    src: {
        type: STRING,
        allowNull: false,
    },
    alt: {
        type: STRING,
        allowNull: false,
        defaultValue: 'image'
    },
    userId: {
        type: UUID,
        allowNull: true,
    },
    roomId: {
        type: INTEGER,
        allowNull: true,
    },
    studioId: {
        type: INTEGER,
        allowNull: true,
    },
    eventId: {
        type: INTEGER,
        allowNull: true,
    }
} )
