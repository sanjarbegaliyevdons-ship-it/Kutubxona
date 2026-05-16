# Manual testing

Bu hujjat MVP'ni qo'lda test qilish tartibini tushuntiradi.

## Login test

- Admin username va password bilan login qilib ko'riladi.
- Noto'g'ri password kiritilganda xato xabari chiqishi tekshiriladi.
- Logout ishlashi tekshiriladi.

## Books test

- Yangi kitob qo'shiladi.
- Kitob ma'lumotlari tahrirlanadi.
- Kitob qidiruv orqali topiladi.
- Kerak bo'lsa kitob o'chiriladi yoki inactive qilinadi.

## Users test

- Yangi foydalanuvchi qo'shiladi.
- Foydalanuvchi ma'lumotlari tahrirlanadi.
- Foydalanuvchi qidiruv orqali topiladi.
- Kerak bo'lsa foydalanuvchi o'chiriladi yoki inactive qilinadi.

## Borrow test

- Mavjud kitob foydalanuvchiga beriladi.
- `available_count` kamaygani tekshiriladi.
- `available_count` 0 bo'lsa, kitob berilmasligi tekshiriladi.
- Borrow record yaratilgani tekshiriladi.

## Return test

- Berilgan kitob qaytariladi.
- `available_count` oshgani tekshiriladi.
- Borrow record `returned` holatiga o'tgani tekshiriladi.

## Dashboard test

- Jami kitoblar soni ko'rinadi.
- Foydalanuvchilar soni ko'rinadi.
- Aktiv borrow records ko'rinadi.
- Kechikkan kitoblar soni to'g'ri chiqishi tekshiriladi.

## Desktop build test

- Backend local ishga tushiriladi.
- Desktop app ishga tushiriladi.
- Desktop app backend bilan ulanishi tekshiriladi.
- SQLite database ishlayotgani tekshiriladi.
