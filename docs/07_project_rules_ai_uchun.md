# 07. Project rules — AI uchun

Bu loyiha kodini asosan AI yozadi. AI har safar shu qoidalarga amal qilishi kerak.

## Umumiy qoida

- Kod sodda bo'lsin.
- Murakkab architecture qilinmasin.
- MVP uchun kerak bo'lmagan narsa yozilmasin.
- Har bir modul alohida va tushunarli bo'lsin.
- O'zbekcha UI textlar ishlatilsin.

## Texnologiyalar

### Backend

- Python
- FastAPI
- SQLAlchemy
- SQLite
- Pydantic

### Desktop / Frontend

- Electron
- React
- TypeScript
- React Router
- Axios yoki Fetch

## Til qoidasi

UI textlar o'zbekcha bo'ladi.

Lekin keyinchalik ingliz tili qo'shilishi uchun textlar alohida translation faylda saqlansin.

Masalan:

```ts
t('books.add')
```

## Naming convention

### Backend

- fayllar: `snake_case`
- funksiyalar: `snake_case`
- classlar: `PascalCase`

### Frontend

- componentlar: `PascalCase`
- variables: `camelCase`
- fayllar: `kebab-case` yoki `PascalCase`

## Backend folder tavsiyasi

```txt
backend/
  app/
    main.py
    database.py
    models/
    schemas/
    routers/
    services/
```

## Desktop folder tavsiyasi

```txt
desktop/
  src/
    main/
    renderer/
      components/
      pages/
      services/
      translations/
```

## AI uchun muhim cheklovlar

AI quyidagilarni qilmasin:

- microservice
- Kubernetes
- Docker majburiy qilish
- Kafka
- Redis majburiy qilish
- murakkab permission engine
- ortiqcha abstraction

## Kod yozish tartibi

Har bir taskda AI quyidagilarni qilishi kerak:

1. Avval kerakli fayllarni yaratadi.
2. Minimal ishlaydigan kod yozadi.
3. Error handling qo'shadi.
4. Oddiy test yoki manual test qadamlarini yozadi.

