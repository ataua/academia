import db from '../db/db'
import { DataTypes, Model } from "sequelize";
import { IEvent } from "../types/models";
import { RoomModel } from './RoomModel';
import { InstructorModel } from './InstructorModel';
import { ImageModel } from './ImageModel';

const { UUID, INTEGER, STRING, ENUM, TEXT, BOOLEAN } = DataTypes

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
    price: {
        type: INTEGER,
        defaultValue: 0,
    },
    priceType: {
        type: ENUM,
        values: [ 'monthly', 'once' ],
        allowNull: false,
    },
    imageId: {
        type: INTEGER,
        allowNull: true,
    },
    instructorId: {
        type: UUID,
        allowNull: false,
    },
    roomId: {
        type: INTEGER,
        allowNull: false,
    },
    availableSpots: {
        type: INTEGER,
        defaultValue: 0,
    },
    isAuthorized: {
        type: BOOLEAN,
        defaultValue: false,
    }
}, {
    timestamps: true,
} )

EventModel.hasOne( ImageModel, { foreignKey: 'imageId', onDelete: 'CASCADE', onUpdate: 'CASCADE' } )
ImageModel.belongsTo( EventModel, { foreignKey: 'imageId' } )

RoomModel.hasMany( EventModel, { foreignKey: 'roomId', onDelete: 'CASCADE', onUpdate: 'CASCADE', } )
EventModel.belongsTo( RoomModel, { foreignKey: 'roomId', } )

InstructorModel.hasMany( EventModel, { foreignKey: 'instructorId', onDelete: 'CASCADE', onUpdate: 'CASCADE' } )
EventModel.belongsTo( InstructorModel, { foreignKey: 'instructorId' } )
