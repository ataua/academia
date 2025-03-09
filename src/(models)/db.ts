import { env } from "process";
import { Dialect, Sequelize } from "sequelize";
import pg from "pg";
// import mysql2 from 'mysql2';

const {
    DB_HOST,
    DB_NAME = 'agendamento',
    DB_USERNAME = 'postgres',
    DB_PASSWORD = 'postgres',
} = env

const dbOptions = {
    host: DB_HOST,
    port: 5432,
    dialect: 'postgres' as Dialect,
    dialectModule: pg,
    // inserir apenas se estiver na versão de homologação
    ...(env.ENVIRONMENT == 'STAGING' && {
        dialectOptions: {
            ssl: { // Configuração específica para SSL
                require: true,
                rejectUnauthorized: false // Desativa verificação do certificado
            }
        }
    })
};

const db = new Sequelize(
    DB_NAME,
    DB_USERNAME,
    DB_PASSWORD,
    dbOptions
);

export default db;
