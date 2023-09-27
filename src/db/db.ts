import { env } from "process";
import { Sequelize } from "sequelize";

const {
    DB_DIALECT = 'mysql',
    DB_HOST = 'localhost',
    DB_NAME = 'casadeelo-agendamento',
    DB_USERNAME = 'user',
    DB_PASSWORD = 'pwd',
} = env
const dialect = DB_DIALECT == 'postgres' ? 'postgres' : 'mysql'

const db = new Sequelize(
    DB_NAME,
    DB_USERNAME,
    DB_PASSWORD,
    {
        host: DB_HOST,
        dialect,
        pool: {}
    }
);

export default db
