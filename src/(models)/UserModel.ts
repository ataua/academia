import { IUser } from '@/(types)/models';
import db from '@/(models)/db'
import { DataTypes, Model } from "sequelize";

const { UUID, UUIDV4, INTEGER, STRING, TEXT, ENUM } = DataTypes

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
        imageId: {
            type: INTEGER,
            allowNull: true,
        },
        role: {
            type: ENUM,
            values: [ 'user', 'instructor1', 'instructor2', 'admin' ],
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
