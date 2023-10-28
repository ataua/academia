import db from '../db/db'
import { DataTypes, Model } from "sequelize";
import { IStudio } from "../types/models";
import { UserModel } from "./UserModel";
import { ImageModel } from './ImageModel';

const { INTEGER, UUID, STRING, TEXT, DATE } = DataTypes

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
    imageId: {
        type: INTEGER,
        allowNull: true,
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
    adminId: {
        type: UUID,
        allowNull: false,
    }
}, {
    timestamps: true,
} )
StudioModel.belongsTo( UserModel, { foreignKey: 'adminId', onDelete: 'SET NULL', onUpdate: 'CASCADE' } )
UserModel.hasMany( StudioModel, { foreignKey: 'adminId' } )

ImageModel.belongsTo( StudioModel, { foreignKey: 'studioId', onDelete: 'CASCADE', onUpdate: 'CASCADE' } )
StudioModel.hasOne( ImageModel, { foreignKey: 'studioId' } )


