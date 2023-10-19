
import db from '../db/db'
import { DataTypes, Model } from "sequelize";
import { IUser } from "../types/models";
import { ImageModel } from './ImageModel';

const { UUID, UUIDV4, STRING, TEXT, BOOLEAN } = DataTypes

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
            type: STRING,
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

UserModel.hasOne( ImageModel, { foreignKey: 'imageId', onDelete: 'CASCADE', onUpdate: 'CASCADE' } )
ImageModel.belongsTo( UserModel, { foreignKey: 'userId' } )
