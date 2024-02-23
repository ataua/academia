import db from '@/(models)/db'
import { DataTypes, Model } from "sequelize";
import { UserModel } from "@/(models)/UserModel";
import { IStudio } from '@/(types)/models';

const { INTEGER, UUID, STRING, TEXT } = DataTypes

export const StudioModel = db.define<Model<IStudio>>( 'studios', {
    id: {
        type: INTEGER,
        primaryKey: true,
        allowNull: false,
        autoIncrement: true,
    },
    name: {
        type: STRING( 191 ),
        allowNull: false,
        unique: true,
    },
    address: {
        type: STRING( 191 ),
        allowNull: false,
    },
    phone: {
        type: STRING( 191 ),
        allowNull: false,
    },
    email: {
        type: STRING( 191 ),
        allowNull: false,
    },
    website: {
        type: STRING( 191 ),
        allowNull: true,
    },
    description: {
        type: TEXT,
        allowNull: true,
    },
}, {
    timestamps: true,
} )
StudioModel.belongsTo( UserModel, { foreignKey: 'adminId', as: 'admin', onDelete: 'SET NULL', onUpdate: 'CASCADE' } )
UserModel.hasMany( StudioModel, { foreignKey: 'adminId', as: 'studios' } )



