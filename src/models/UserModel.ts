
import db from '../db/db'
import { DataTypes, Model } from "sequelize";
import { IUser } from "../types/models";
import { ImageModel } from './ImageModel';

const { UUID, UUIDV4, INTEGER, STRING, TEXT, BOOLEAN } = DataTypes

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

ImageModel.belongsTo( UserModel, { foreignKey: 'userId', as: 'user' } )
UserModel.hasOne( ImageModel, { foreignKey: 'userId', as: 'image', onDelete: 'CASCADE', onUpdate: 'CASCADE' } )
