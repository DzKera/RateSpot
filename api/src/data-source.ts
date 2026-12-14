import 'dotenv/config';
import { DataSource, DataSourceOptions } from 'typeorm';

export const options: DataSourceOptions = {
  type: 'mysql',
  username: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  entities: [],
  migrations: [__dirname + '/migrations/*{.ts,.js}'],
  migrationsRun: true,
};
export default new DataSource(options);
