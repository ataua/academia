
import { DataTypes, Model } from "sequelize";
import db from '../db/db'
import { IUserAttributes, IUserModel } from "../types/models";

const { UUID, UUIDV4, STRING, TEXT, BOOLEAN } = DataTypes

export const UserModel = db.define<Model<IUserModel, IUserAttributes>>( 'users',
    {
        id: {
            type: UUID,
            primaryKey: true,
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
            allowNull: false,
        },
        email: {
            type: STRING,
            allowNull: false,
            unique: true,
        },
        whatsapp: {
            type: STRING,
            allowNull: false,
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
            type: TEXT
        }
    },
    {
        timestamps: true
    }
)


