# 10. Frontend/Desktop tuzilma

Desktop dastur Electron + React + TypeScript orqali qilinadi.

## Asosiy ekranlar

### LoginPage

- username
- password
- login button
- error message

### DashboardPage

- jami kitoblar
- foydalanuvchilar soni
- berilgan kitoblar
- kechikkanlar

### BooksPage

- kitoblar jadvali
- qidirish
- qo'shish
- tahrirlash
- o'chirish

### UsersPage

- foydalanuvchilar jadvali
- qidirish
- qo'shish
- tahrirlash

### BorrowPage

- foydalanuvchi tanlash
- kitob tanlash
- qaytarish sanasi
- kitob berish tugmasi

### ReturnPage

- aktiv berilgan kitoblar
- qaytarish tugmasi

### ReportsPage

- aktiv borrow records
- overdue records
- eng ko'p olingan kitoblar

### Foydalanuvchi limited UI

- login role select ichida `Admin`, `Kutubxonachi`, `Foydalanuvchi`
- foydalanuvchi sidebar: Dashboard, Kitoblar, Mening kitoblarim, Profil, Chiqish
- foydalanuvchi kitob qo'shmaydi, tahrirlamaydi va o'chirmaydi
- mock data bilan ishlaydi, real auth va backend integration qilinmaydi

## Tavsiya qilingan struktura

```txt
desktop/
  src/
    main/
      main.ts
    renderer/
      app.tsx
      components/
        Sidebar.tsx
        Header.tsx
        Table.tsx
      pages/
        LoginPage.tsx
        DashboardPage.tsx
        BooksPage.tsx
        UsersPage.tsx
        BorrowPage.tsx
        ReturnPage.tsx
        ReportsPage.tsx
      services/
        api.ts
        auth.service.ts
        books.service.ts
        users.service.ts
        borrow.service.ts
      translations/
        uz.json
        en.json
```

## UI tili

Hozircha `uz.json` ishlatiladi.

`en.json` keyinchalik to'ldiriladi.

## UI qoidalari

- sodda dashboard
- chap sidebar
- yuqorida header
- jadval + form strukturasi
- ortiqcha animatsiya kerak emas
