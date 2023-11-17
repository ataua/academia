import { env } from "process";
import { Dialect, Sequelize } from "sequelize";

const {
    DB_DIALECT,
    DB_HOST,
    DB_NAME = 'agendamento',
    DB_USERNAME = 'agendamento',
    DB_PASSWORD,
} = env

const db = new Sequelize(
    DB_NAME,
    DB_USERNAME,
    DB_PASSWORD,
    {
        host: DB_HOST,
        dialect: DB_DIALECT as Dialect,
        pool: {}
    }
);

export default db
