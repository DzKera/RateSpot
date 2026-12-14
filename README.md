# Рейтинг заведений

NestJS, TypeORM, MySQL, Next.js, Ant Design, Axios, Zustand.


## Запуск

1. MySQL: `CREATE DATABASE rating CHARACTER SET utf8mb4;`
2. server/.env: DB_USER, DB_PASS, DB_NAME
3. `cd server && pnpm install && pnpm approve-builds` (разрешить bcrypt)
4. `pnpm run seed` (создаёт таблицы и данные)
5. `pnpm run start:dev` (порт 4000)
6. `cd client && pnpm install && pnpm run dev` (порт 3000)

## Начальные данные

admin / admin123. Пользователи timur, aigerim, dana / user123.
Три заведения, одно без отзывов.

## Маршруты

- POST /auth/register, /auth/login, /auth/logout; GET /auth/me
- GET /places, /places/:id; POST /places (вход)
- POST /places/:id/reviews, /places/:id/photos (вход)
- DELETE /places/:id, /reviews/:id, /photos/:id (admin)
