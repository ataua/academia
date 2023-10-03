import db from '../db/db'
import { DataTypes, Model } from "sequelize";
import { EventModel } from './EventModel';
import { RoomModel } from './RoomModel';
import { IScheduleModel } from '../types/models';

const { INTEGER, DATE, TIME } = DataTypes;

export const ScheduleModel = db.define<Model<IScheduleModel>>(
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
        start_time: {
            type: TIME,
            allowNull: false,
        },
        end_time: {
            type: TIME,
            allowNull: false,
        },
        roomId: {
            type: INTEGER,
            allowNull: false,
        },
        eventId: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
    },
    {
        timestamps: true,
    }
);

ScheduleModel.belongsTo( RoomModel, { foreignKey: 'roomId', onDelete: 'CASCADE', onUpdate: 'CASCADE' } )
ScheduleModel.belongsTo( EventModel, { foreignKey: 'eventId', onDelete: 'CASCADE', onUpdate: 'CASCADE' } )
