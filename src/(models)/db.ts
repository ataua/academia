import { env } from "process";
import { Dialect, Sequelize } from "sequelize";
import pg from "pg";
import mysql2 from "mysql2";

const {
    DB_DIALECT = 'postgres',
    DB_HOST,
    DB_NAME = 'agendamento',
    DB_USERNAME = 'agendamento',
    DB_PASSWORD,
} = env

const dbOptions = {
    host: DB_HOST,
    dialect: DB_DIALECT as Dialect,
    dialectModule: DB_DIALECT === 'postgres' ? pg : mysql2
};

// if ( !dbOptions.dialectModule ) {
//     delete dbOptions.dialectModule;
// }

const db = new Sequelize(
    DB_NAME,
    DB_USERNAME,
    DB_PASSWORD,
    dbOptions
);

export default db;
