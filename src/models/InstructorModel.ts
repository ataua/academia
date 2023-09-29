import db from '../db/db'
import { DataTypes, Model } from "sequelize";
import { IInstructor } from "../types/models";
import { UserModel } from './UserModel';

const { INTEGER, UUIDV4, BOOLEAN } = DataTypes

export const InstructorModel = db.define<Model<IInstructor>>( 'instructors', {
    id: {
        type: UUIDV4,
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
