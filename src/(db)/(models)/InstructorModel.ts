import { IInstructor } from '@/(types)/models';
import db from '@/(db)/db'
import { DataTypes, Model } from "sequelize";
import { UserModel } from '@/(db)/models/UserModel';
import { StudioModel } from '@/(db)/models/StudioModel';

const { INTEGER, UUID, BOOLEAN } = DataTypes

export const InstructorModel = db.define<Model<IInstructor>>( 'instructors', {
    id: {
        type: UUID,
        primaryKey: true,
        allowNull: false,
    },
    studioId: {
        type: INTEGER,
        allowNull: false,
    },
    canCreate: {
        type: BOOLEAN,
        defaultValue: false,
    }
}, {
    timestamps: true
} )

InstructorModel.belongsTo( UserModel, { foreignKey: 'id', onDelete: 'SET NULL', onUpdate: 'CASCADE' } )
UserModel.hasOne( InstructorModel, { foreignKey: 'id' } )

InstructorModel.belongsTo( StudioModel, { foreignKey: 'studioId', onDelete: 'SET NULL', onUpdate: 'CASCADE' } )
StudioModel.hasMany( InstructorModel, { foreignKey: 'studioId' } )
