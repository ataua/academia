import db from '@/(models)/db'
import { DataTypes, Model } from "sequelize";
import { RoomModel } from '@/(models)/RoomModel';
import { IEvent } from '@/(types)/models';
import { UserModel } from './UserModel';

const { UUID, INTEGER, STRING, ENUM, TEXT, BOOLEAN, DATE } = DataTypes

export const EventModel = db.define<Model<IEvent>>( 'events', {
    id: {
        type: INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    name: {
        type: STRING( 191 ),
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
    instructorId: {
        type: UUID,
        allowNull: false,
    },
    start: {
        type: DATE,
        allowNull: false,
    },
    end: {
        type: DATE,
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

EventModel.belongsTo( RoomModel, { foreignKey: 'roomId', as: 'room', onDelete: 'CASCADE', onUpdate: 'CASCADE' } )
RoomModel.hasMany( EventModel, { foreignKey: 'roomId', as: 'events', onDelete: 'SET NULL', onUpdate: 'CASCADE' } )

EventModel.belongsTo( UserModel, { foreignKey: 'instructorId', as: 'instructor', onDelete: 'CASCADE', onUpdate: 'CASCADE' } )
UserModel.hasMany( EventModel, { foreignKey: 'instructorId', as: 'instructorEvents', onDelete: 'SET NULL', onUpdate: 'CASCADE' } )

// as definições das relações many to many entre user (aluno) e event estão em ./AttendeeModel.ts

