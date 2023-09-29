import db from '../db/db'
import { DataTypes, Model } from "sequelize";
import { IEvent } from "../types/models";
import { RoomModel } from './RoomModel';

const { INTEGER, STRING, ENUM, TEXT, BOOLEAN } = DataTypes

export const EventModel = db.define<Model<IEvent>>( 'events', {
    id: {
        type: INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    name: {
        type: STRING,
        allowNull: false,
    },
    type: {
        type: ENUM,
        values: [ 'class', 'meeting' ],
        allowNull: false,
    },
    description: {
        type: TEXT,
        allowNull: true,
    },
    instructor_id: {
        type: INTEGER,
        allowNull: false,
    },
    price: {
        type: INTEGER,
        defaultValue: 0,
    },
    room_id: {
        type: INTEGER,
        allowNull: false,
    },
    available_spots: {
        type: INTEGER,
        defaultValue: 0,
    },
    is_authorized: {
        type: BOOLEAN,
        defaultValue: false,
    }
}, {
    timestamps: true,
} )

EventModel.belongsTo( RoomModel, { foreignKey: 'room_id', } )

await EventModel.sync()
