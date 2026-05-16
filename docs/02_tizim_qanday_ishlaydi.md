# 02. Tizim qanday ishlaydi

Kutubxona tizimi kitoblar va ularni olgan foydalanuvchilarni nazorat qiladi.

## Asosiy ish oqimi

1. Admin yoki kutubxonachi tizimga kiradi.
2. Kitoblar bazaga qo'shiladi.
3. Foydalanuvchilar ro'yxatga olinadi.
4. Foydalanuvchiga kitob beriladi.
5. Tizim kitob holatini `berilgan` deb belgilaydi.
6. Foydalanuvchi kitobni qaytarganda tizim holatni yangilaydi.
7. Dashboardda asosiy statistika ko'rinadi.

## Kitob holatlari

- `mavjud` — kitob bor va berish mumkin
- `berilgan` — kitob foydalanuvchida
- `yo'qolgan` — kitob yo'qolgan deb belgilangan
- `ta'mirda` — kitob vaqtincha ishlatilmaydi

## Borrow/Return oqimi

### Kitob berish

1. Kutubxonachi foydalanuvchini tanlaydi.
2. Kitobni tanlaydi.
3. Qaytarish muddatini kiritadi.
4. Tizim borrow record yaratadi.
5. Kitob soni kamayadi yoki status yangilanadi.

### Kitob qaytarish

1. Kutubxonachi aktiv borrow recordni topadi.
2. `Qaytarildi` tugmasini bosadi.
3. Tizim qaytarilgan sanani saqlaydi.
4. Kitob yana mavjud bo'ladi.

## Oddiy qoida

Kitob berishdan oldin tizim kitob mavjudligini tekshirishi kerak.

