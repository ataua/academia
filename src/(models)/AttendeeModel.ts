import db from '@/(models)/db'
import { DataTypes, Model } from "sequelize";
import { EventModel } from '@/(models)/EventModel';
import { UserModel } from '@/(models)/UserModel';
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

UserModel.belongsToMany( EventModel, { through: AttendeeModel, onDelete: 'CASCADE', as: 'enrolledEvents' } );
EventModel.belongsToMany( UserModel, { through: AttendeeModel, onDelete: 'CASCADE', as: 'eventAttendees' } );
