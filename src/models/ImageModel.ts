import db from "@/db/db";
import { IImage } from "@/types/models";
import { DataTypes, Model } from "sequelize";
import { UserModel } from "./UserModel";

const { INTEGER, STRING } = DataTypes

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
    }
} )
