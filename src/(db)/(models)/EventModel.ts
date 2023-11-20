import db from '@/(db)/db'
import { DataTypes, Model } from "sequelize";
import { RoomModel } from '@/(db)/models/RoomModel';
import { InstructorModel } from '@/(db)/models/InstructorModel';
import { IEvent } from '@/(types)/models';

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
    repeat: {
        type: INTEGER,
        defaultValue: 0,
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

EventModel.belongsTo( RoomModel, { foreignKey: 'roomId', } )
RoomModel.hasMany( EventModel, { foreignKey: 'roomId', onDelete: 'CASCADE', onUpdate: 'CASCADE', } )

EventModel.belongsTo( InstructorModel, { foreignKey: 'instructorId' } )
InstructorModel.hasMany( EventModel, { foreignKey: 'instructorId', onDelete: 'CASCADE', onUpdate: 'CASCADE' } )



