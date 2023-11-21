import db from '@/(db)/db'
import { DataTypes, Model } from "sequelize";
import { UserModel } from './UserModel';
import { StudioModel } from './StudioModel';
import { IInstructor } from '@/(types)/models';

const { INTEGER, UUID, BOOLEAN } = DataTypes

export const InstructorModel = db.define<Model<IInstructor>>( 'instructors', {
    id: {
        type: UUID,
        primaryKey: true,
        allowNull: false,
    },
    studioId: {
        type: INTEGER,
        allowNull: true,
    },
    canCreate: {
        type: BOOLEAN,
        defaultValue: false,
    }
}, {
    timestamps: true,
    paranoid: true
} )

InstructorModel.belongsTo( UserModel, { foreignKey: 'id', onDelete: 'SET NULL', onUpdate: 'CASCADE' } )
UserModel.hasOne( InstructorModel, { foreignKey: 'id' } )

InstructorModel.belongsTo( StudioModel, { foreignKey: 'studioId', onDelete: 'SET NULL', onUpdate: 'CASCADE' } )
StudioModel.hasMany( InstructorModel, { foreignKey: 'studioId' } )
