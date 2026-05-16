# 09. API contract

Backend va desktop frontend shu API kelishuviga amal qiladi.

## Auth

### POST /auth/login

Request:

```json
{
  "username": "admin",
  "password": "123456"
}
```

Response:

```json
{
  "access_token": "token",
  "user": {
    "id": 1,
    "full_name": "Admin",
    "role": "admin"
  }
}
```

## Books

### GET /books

Query:

```txt
?q=search&page=1&limit=20
```

Response:

```json
{
  "items": [],
  "total": 0
}
```

### POST /books

Request:

```json
{
  "title": "Kitob nomi",
  "author": "Muallif",
  "category_id": 1,
  "total_count": 5,
  "location": "A-1"
}
```

### PUT /books/{id}

Kitob ma'lumotlarini yangilaydi.

### DELETE /books/{id}

Kitobni o'chiradi yoki inactive qiladi.

## Users

### GET /users

Foydalanuvchilar ro'yxati.

### POST /users

Request:

```json
{
  "full_name": "Ali Valiyev",
  "phone": "+998901234567",
  "role": "reader"
}
```

## Borrow

### POST /borrow

Request:

```json
{
  "user_id": 1,
  "book_id": 10,
  "due_date": "2026-06-01"
}
```

Response:

```json
{
  "id": 1,
  "status": "active"
}
```

## Return

### POST /borrow/{id}/return

Kitobni qaytarilgan deb belgilaydi.

## Dashboard

### GET /dashboard/stats

Response:

```json
{
  "total_books": 100,
  "total_users": 30,
  "active_borrows": 12,
  "overdue_borrows": 2
}
```

