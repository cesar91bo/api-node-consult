import sql from 'mssql/msnodesqlv8.js';
import 'dotenv/config';

const server = process.env.DB_INSTANCE
  ? `${process.env.DB_SERVER}\\${process.env.DB_INSTANCE}`
  : process.env.DB_SERVER;

const config = {
  server,
  database: process.env.DB_DATABASE,
  driver: 'msnodesqlv8',
  options: {
    trustedConnection: true,
    trustServerCertificate: true,
  },
};

export const poolPromise = sql.connect(config)
  .then(pool => {
    console.log('Conectado a SQL Server');
    return pool;
  })
  .catch(err => {
    console.error('Error al conectar con SQL Server:', err);
    process.exit(1);
  });

export { sql };
