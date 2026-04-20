# Практика 19: API пользователей + PostgreSQL

Реализовано REST API для сущности пользователя с обязательными маршрутами из задания.

## Стек

- Node.js
- Express
- PostgreSQL
- Sequelize

## Запуск

1. Установить зависимости:

```bash
npm install
```

2. Создать файл `.env` на основе `.env.example` и указать свои параметры PostgreSQL:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=practice19
DB_USER=postgres
DB_PASSWORD=postgres
```

3. Убедиться, что база данных `practice19` существует.

4. Запустить сервер:

```bash
npm start
```

При старте сервер подключается к PostgreSQL и создает таблицу `users` (если ее нет).

## Сущность User

- `id` (Integer, PK, auto increment)
- `first_name` (Varchar)
- `last_name` (Varchar)
- `age` (Integer)
- `created_at` (Timestamp в unix, seconds)
- `updated_at` (Timestamp в unix, seconds)

## Маршруты

- `POST /api/users` - создание пользователя
- `GET /api/users` - список пользователей
- `GET /api/users/:id` - пользователь по ID
- `PATCH /api/users/:id` - обновление пользователя
- `DELETE /api/users/:id` - удаление пользователя

## Примеры запросов

Создание пользователя:

```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"first_name":"Ivan","last_name":"Petrov","age":20}'
```

Получение списка:

```bash
curl http://localhost:3000/api/users
```

Обновление:

```bash
curl -X PATCH http://localhost:3000/api/users/1 \
  -H "Content-Type: application/json" \
  -d '{"age":21}'
```

Удаление:

```bash
curl -X DELETE http://localhost:3000/api/users/1
```
