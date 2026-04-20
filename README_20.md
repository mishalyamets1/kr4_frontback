# Практика 20: API пользователей + MongoDB

Реализация 20-й практики на NoSQL (MongoDB) с обязательными маршрутами CRUD.

## Что реализовано

- Подключение к MongoDB через mongoose
- Сущность `User` с полями:
  - `id` (Integer, автоинкремент)
  - `first_name` (String)
  - `last_name` (String)
  - `age` (Number)
  - `created_at` (unix timestamp, seconds)
  - `updated_at` (unix timestamp, seconds)
- Маршруты:
  - `POST /api/users`
  - `GET /api/users`
  - `GET /api/users/:id`
  - `PATCH /api/users/:id`
  - `DELETE /api/users/:id`

## Подготовка

1. Установить и запустить MongoDB локально.
2. Проверить, что MongoDB слушает `mongodb://127.0.0.1:27017`.
3. В `.env` добавить/проверить:

```env
PORT_20=3001
MONGO_URI=mongodb://127.0.0.1:27017
MONGO_DB_NAME=practice20
```

## Запуск

```bash
npm run start:20
```

## Проверка

Создать пользователя:

```bash
curl -X POST http://localhost:3001/api/users \
  -H "Content-Type: application/json" \
  -d '{"first_name":"Anna","last_name":"Ivanova","age":19}'
```

Список пользователей:

```bash
curl http://localhost:3001/api/users
```

Обновить пользователя:

```bash
curl -X PATCH http://localhost:3001/api/users/1 \
  -H "Content-Type: application/json" \
  -d '{"age":20}'
```

Удалить пользователя:

```bash
curl -X DELETE http://localhost:3001/api/users/1
```
