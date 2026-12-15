### Пользователи
- Регистрация и авторизация.
- Авторизация через HTTP-only cookie.
- Просмотр списка заведений и подробной информации о каждом из них.
- Просмотр общей оценки и оценок по отдельным категориям.
- Просмотр отзывов и фотографий.
- Добавление отзывов с оценками кухни, обслуживания и обстановки.
- Загрузка фотографий заведений.

### Администрирование
- Создание заведений.
- Удаление заведений.
- Удаление отзывов и фотографий.
- Разграничение прав доступа по ролям `user` и `admin`.

## Установка и запуск

### 2. Настройка Backend

```bash
cd api
pnpm install
```

Создайте файл `.env` в папке `api`:

```env
PORT=8000

DB_USER=root
DB_PASS=your_password
DB_NAME=restaurant_ratings

WEB_ORIGIN=http://localhost:3000
```

Создайте базу данных MySQL с именем `restaurant_ratings`.

Запустите backend:

```bash
pnpm run start:dev
```

API будет доступно по адресу:

```text
http://localhost:8000/api
```

### 3. Настройка Frontend

Откройте второй терминал:

```bash
cd web
pnpm install
```

Создайте файл `.env.local`:

```env
NEXT_PUBLIC_API=http://localhost:8000/api
```

Запустите frontend:

```bash
pnpm run dev
```

Приложение будет доступно по адресу:

```text
http://localhost:3000
```

## API

Основные маршруты:

| Метод | Endpoint | Описание |
|---|---|---|
| POST | `/api/auth/register` | Регистрация |
| POST | `/api/auth/login` | Авторизация |
| GET | `/api/auth/me` | Текущий пользователь |
| POST | `/api/auth/logout` | Выход |
| GET | `/api/places` | Список заведений |
| GET | `/api/places/:id` | Информация о заведении |
| POST | `/api/places` | Создание заведения |
| DELETE | `/api/places/:id` | Удаление заведения |
| POST | `/api/places/:id/reviews` | Добавление отзыва |
| DELETE | `/api/reviews/:id` | Удаление отзыва |
| POST | `/api/places/:id/photos` | Загрузка фотографии |
| DELETE | `/api/photos/:id` | Удаление фотографии |

## Безопасность

- Пароли хранятся в виде bcrypt-хешей.
- Сессия хранится в HTTP-only cookie.
- Доступ к защищённым маршрутам контролируется через Guards.
- Для административных операций предусмотрена отдельная проверка роли.
- Входящие данные проверяются с помощью class-validator.


админка 
kerim
123456