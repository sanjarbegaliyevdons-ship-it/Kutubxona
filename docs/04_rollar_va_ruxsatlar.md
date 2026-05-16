# 04. Rollar va ruxsatlar

MVP uchun admin va kutubxonachi asosiy operation rollar hisoblanadi. Frontend mock UI darajasida foydalanuvchi roli ham qo'shiladi.

## 1. Admin

Admin barcha imkoniyatlarga ega.

### Ruxsatlari

- kitob qo'shish, tahrirlash, o'chirish
- foydalanuvchi qo'shish, tahrirlash, o'chirish
- kutubxonachi qo'shish
- kitob berish/qaytarish
- dashboard ko'rish
- hisobotlarni ko'rish

## 2. Kutubxonachi

Kutubxonachi kundalik ishlarni bajaradi.

### Ruxsatlari

- kitoblar ro'yxatini ko'rish
- kitob qidirish
- foydalanuvchilarni ko'rish
- foydalanuvchi qo'shish
- kitob berish
- kitob qaytarish
- dashboard ko'rish

### Cheklovlari

- adminlarni boshqara olmaydi
- tizim sozlamalarini o'zgartira olmaydi

## 3. Foydalanuvchi

Foydalanuvchi kitoblarni ko'radi, o'z kitoblarini kuzatadi va profil ma'lumotlarini ko'radi.

### Ruxsatlari

- dashboard ko'rish
- kitoblar ro'yxatini ko'rish
- kitob qidirish va kategoriya bo'yicha filterlash
- mavjud kitob uchun so'rov yuborish yoki band qilish
- hozir olingan kitoblari va tarixini ko'rish
- profil ma'lumotlarini ko'rish

### Cheklovlari

- kitob qo'sha olmaydi
- kitob tahrirlay olmaydi
- kitob o'chira olmaydi
- foydalanuvchilar, berish/qaytarish va hisobot operation ekranlarini ko'ra olmaydi

## Keyinchalik qo'shilishi mumkin

Real backend auth va foydalanuvchi kabineti keyingi bosqichda alohida task sifatida qilinadi.
