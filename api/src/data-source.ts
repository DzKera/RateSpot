import 'dotenv/config';
import { DataSource, DataSourceOptions } from 'typeorm';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

console.log('DB_USER:', JSON.stringify(process.env.DB_USER));
console.log('DB_PASS:', !!process.env.DB_PASS);
console.log('DB_NAME:', process.env.DB_NAME);

export const options: DataSourceOptions = {
  type: 'mysql',
  username: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  entities: [__dirname + '/**/*.entity{.ts,.js}'],
  migrations: [__dirname + '/migrations/*{.ts,.js}'],
  migrationsRun: false,
  extra: {
    allowPublicKeyRetrieval: true,
  },
};

export default new DataSource(options);
