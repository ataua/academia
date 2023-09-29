
import db from '../db/db'
import { DataTypes, Model } from "sequelize";
import { IUser } from "../types/models";

const { UUIDV4, STRING, TEXT, BOOLEAN } = DataTypes

export const UserModel = db.define<Model<IUser>>( 'users',
    {
        id: {
            type: UUIDV4,
            primaryKey: true,
            allowNull: false,
            defaultValue: UUIDV4,
        },
        username: {
            type: STRING,
            allowNull: false,
            unique: true,
        },
        name: {
            type: STRING,
            allowNull: false,
        },
        lastName: {
            type: STRING,
            allowNull: true,
        },
        email: {
            type: STRING,
            allowNull: false,
            unique: true,
        },
        whatsapp: {
            type: STRING,
            allowNull: true,
        },
        password: {
            type: STRING,
            allowNull: false,
        },
        isAdmin: {
            type: BOOLEAN,
            defaultValue: false,
        },
        isInstructor: {
            type: BOOLEAN,
            defaultValue: false,
        },
        description: {
            type: TEXT,
            allowNull: true,
        },
    },
    {
        timestamps: true,
    }
)

await UserModel.sync()
