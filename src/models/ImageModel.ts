import db from "@/db/db";
import { IImage } from "@/types/models";
import { DataTypes, Model } from "sequelize";

const { INTEGER, STRING } = DataTypes

export const ImageModel = db.define<Model<IImage>>('image', {
    id: {
        type: INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    url: {
        type: STRING,
        allowNull: false,
    },
    alt: {
        type: STRING,
        allowNull: false,
        defaultValue: 'image'
    }
})
