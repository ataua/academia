import db from '@/(models)/db'
import { DataTypes, Model } from "sequelize";
import { EventModel } from '@/(models)/EventModel';
import { RoomModel } from '@/(models)/RoomModel';
import { ISchedule } from '@/(types)/models';

const { INTEGER, DATE, TIME } = DataTypes;

export const ScheduleModel = db.define<Model<ISchedule>>(
    "schedules",
    {
        id: {
            type: INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        date: {
            type: DATE,
            allowNull: false,
        },
        startTime: {
            type: TIME,
            allowNull: false,
        },
        endTime: {
            type: TIME,
            allowNull: false,
        },
        roomId: {
            type: INTEGER,
            allowNull: false,
        },
        eventId: {
            type: INTEGER,
            allowNull: false,
        },
    },
    {
        timestamps: true,
    }
);

ScheduleModel.belongsTo( RoomModel, { foreignKey: 'roomId', onDelete: 'SET NULL', onUpdate: 'CASCADE' } )
RoomModel.hasMany( ScheduleModel, { foreignKey: 'roomId' } )

ScheduleModel.belongsTo( EventModel, { foreignKey: 'eventId', onDelete: 'CASCADE', onUpdate: 'CASCADE' } )
EventModel.hasMany( ScheduleModel, { foreignKey: 'eventId' } )
