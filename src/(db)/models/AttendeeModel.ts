import db from '@/(db)/db'
import { DataTypes, Model } from "sequelize";
import { EventModel } from './EventModel';
import { UserModel } from './UserModel';
import { IAttendee } from '@/(types)/models';

const { INTEGER, UUID } = DataTypes

export const AttendeeModel = db.define<Model<IAttendee>>( 'attendees', {
    userId: {
        type: UUID,
        references: {
            model: UserModel,
            key: 'id',
        }
    },
    eventId: {
        type: INTEGER,
        references: {
            model: EventModel,
            key: 'id',
        }
    }
}, {
    timestamps: true,
} )

UserModel.belongsToMany( EventModel, { through: AttendeeModel, foreignKey: 'eventId', onDelete: 'CASCADE' } )
EventModel.belongsToMany( UserModel, { through: AttendeeModel, foreignKey: 'userId', onDelete: 'CASCADE' } )
