# 08. Database schema

MVP uchun SQLite ishlatiladi.

## users

Tizimga kiradigan admin/kutubxonachi va kutubxona foydalanuvchilari shu jadvalda saqlanadi.

| Field | Type | Izoh |
|---|---|---|
| id | integer | primary key |
| full_name | string | ism familiya |
| phone | string | telefon raqam |
| email | string | optional |
| username | string | login uchun optional |
| password_hash | string | faqat staff uchun |
| role | string | admin, librarian, reader |
| is_active | boolean | aktiv yoki yo'q |
| created_at | datetime | yaratilgan vaqt |

## categories

| Field | Type | Izoh |
|---|---|---|
| id | integer | primary key |
| name | string | kategoriya nomi |
| created_at | datetime | yaratilgan vaqt |

## books

| Field | Type | Izoh |
|---|---|---|
| id | integer | primary key |
| title | string | kitob nomi |
| author | string | muallif |
| isbn | string | optional |
| category_id | integer | categories bilan bog'lanadi |
| total_count | integer | jami nusxa |
| available_count | integer | mavjud nusxa |
| location | string | javon yoki xona |
| description | text | optional |
| created_at | datetime | yaratilgan vaqt |
| updated_at | datetime | yangilangan vaqt |

## borrow_records

| Field | Type | Izoh |
|---|---|---|
| id | integer | primary key |
| user_id | integer | kitob olgan foydalanuvchi |
| book_id | integer | berilgan kitob |
| borrowed_at | datetime | berilgan sana |
| due_date | datetime | qaytarish muddati |
| returned_at | datetime | qaytarilgan sana |
| status | string | active, returned, overdue |
| note | text | optional |

## Asosiy qoidalar

- Kitob berilganda `available_count` 1 taga kamayadi.
- Kitob qaytarilganda `available_count` 1 taga oshadi.
- `available_count` 0 bo'lsa, kitob berilmaydi.
- `due_date` o'tib ketgan va `returned_at` bo'sh bo'lsa, overdue hisoblanadi.

