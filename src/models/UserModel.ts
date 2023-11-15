import db from '../db/db'
import { DataTypes, Model } from "sequelize";
import { IUser } from "../types/models";

const { UUID, UUIDV4, BLOB, STRING, TEXT, ENUM } = DataTypes

export const UserModel = db.define<Model<IUser>>( 'users',
    {
        id: {
            type: UUID,
            primaryKey: true,
            allowNull: false,
            defaultValue: UUIDV4,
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
        image: {
            type: BLOB,
            allowNull: true,
        },
        role: {
            type: ENUM,
            values: [ 'admin', 'instructor', 'user' ],
            defaultValue: 'user',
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
