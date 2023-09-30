import db from '../db/db'
import { DataTypes, Model } from "sequelize";
import { IInstructor } from "../types/models";
import { UserModel } from './UserModel';

const { INTEGER, UUID, BOOLEAN } = DataTypes

export const InstructorModel = db.define<Model<IInstructor>>( 'instructors', {
    id: {
        type: UUID,
        primaryKey: true,
        allowNull: false,
    },
    studio_id: {
        type: INTEGER,
        allowNull: false,

    },
    can_create: {
        type: BOOLEAN,
        defaultValue: false,
    }
}, {
    timestamps: false
} )
InstructorModel.belongsTo( UserModel, { foreignKey: 'id', } )

await InstructorModel.sync()
