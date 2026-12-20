# HW-39-react — Книга контактів з авторизацією

React + Redux Toolkit + React Router. Реєстрація, логін, оновлення користувача (JWT) і приватна колекція контактів
на бекенді [connections-api.goit.global](https://connections-api.goit.global/docs/).

- Деплой: https://aretmbarsukov.github.io/HW-39-react/

## Маршрути

| Шлях | Доступ | Опис |
|---|---|---|
| `/` | усі | Головна |
| `/register` | тільки гості | Реєстрація |
| `/login` | тільки гості | Вхід |
| `/contacts` | тільки залогінені | Приватні контакти |

## Форма стану

```
{
  auth: { user: { name, email }, token, isLoggedIn, isRefreshing, isLoading, error },
  contacts: { ids, entities, isLoading, error },   // нормалізовано через createEntityAdapter
  filter: ""
}
```

## Запуск

```
npm install
npm start
```

Адресу бекенду можна змінити через `REACT_APP_API_URL` (див. `.env.example`).
