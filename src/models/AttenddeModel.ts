import db from '../db/db'
import { DataTypes, Model } from "sequelize";
import { EventModel } from './EventModel';
import { UserModel } from './UserModel';
import { IAttendee } from '@/types/models';

const { INTEGER, UUIDV4 } = DataTypes

export const AttendeeModel = db.define<Model<IAttendee>>( 'attendees', {
    id: {
        type: INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    user_id: {
        type: UUIDV4,
        references: {
            model: UserModel,
            key: 'id',
        }
    },
    event_id: {
        type: INTEGER,
        references: {
            model: EventModel,
            key: 'id',
        }
    }
}, {
    timestamps: true,
} )
UserModel.belongsToMany( EventModel, { through: AttendeeModel } )
EventModel.belongsToMany( UserModel, { through: AttendeeModel } )

await AttendeeModel.sync()
