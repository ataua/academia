import db from '../db/db'
import { DataTypes, Model } from "sequelize";
import { IStudio } from "../types/models";
import { UserModel } from "./UserModel";

const { INTEGER, UUIDV4, STRING, TEXT, DATE } = DataTypes

export const StudioModel = db.define<Model<IStudio>>( 'studios', {
    id: {
        type: INTEGER,
        primaryKey: true,
        allowNull: false,
        autoIncrement: true,
    },
    name: {
        type: STRING,
        allowNull: false,
        unique: true,
    },
    address: {
        type: STRING,
        allowNull: false,
    },
    phone: {
        type: STRING,
        allowNull: false,
    },
    email: {
        type: STRING,
        allowNull: false,
    },
    website: {
        type: STRING,
        allowNull: true,
    },
    description: {
        type: TEXT,
        allowNull: true,
    },
    responsible_id: {
        type: UUIDV4,
        allowNull: false,
    }
}, {
    timestamps: true,
} )
StudioModel.belongsTo( UserModel, { foreignKey: 'responsible_id', } )

await StudioModel.sync()
