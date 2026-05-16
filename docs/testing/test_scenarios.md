# Test scenarios

Bu hujjat real kutubxona tizimi uchun oddiy test scenario misollarini saqlaydi.

## Scenario 1: Admin login qiladi

1. Admin login oynasini ochadi.
2. Username va password kiritadi.
3. Tizim dashboard sahifasini ochadi.

Kutilgan natija: admin tizimga muvaffaqiyatli kiradi.

## Scenario 2: Kitob qo'shiladi

1. Admin yoki kutubxonachi Books sahifasini ochadi.
2. Yangi kitob ma'lumotlarini kiritadi.
3. Saqlash tugmasini bosadi.

Kutilgan natija: kitob ro'yxatda ko'rinadi.

## Scenario 3: Foydalanuvchi qo'shiladi

1. Users sahifasi ochiladi.
2. Foydalanuvchi ismi, telefoni va roli kiritiladi.
3. Saqlash tugmasi bosiladi.

Kutilgan natija: foydalanuvchi ro'yxatga qo'shiladi.

## Scenario 4: Kitob foydalanuvchiga beriladi

1. Borrow sahifasi ochiladi.
2. Foydalanuvchi tanlanadi.
3. Mavjud kitob tanlanadi.
4. Qaytarish sanasi belgilanadi.
5. Kitob berish tasdiqlanadi.

Kutilgan natija: borrow record yaratiladi va kitobning mavjud soni kamayadi.

## Scenario 5: Kitob qaytariladi

1. Return sahifasi ochiladi.
2. Aktiv borrow record tanlanadi.
3. Qaytarish tugmasi bosiladi.

Kutilgan natija: borrow record `returned` bo'ladi va kitobning mavjud soni oshadi.

## Scenario 6: Kechikkan kitob tekshiriladi

1. Qaytarish muddati o'tgan borrow record mavjud bo'ladi.
2. Dashboard yoki Reports sahifasi ochiladi.
3. Kechikkan kitoblar ro'yxati tekshiriladi.

Kutilgan natija: muddati o'tgan kitob overdue sifatida ko'rinadi.

## Scenario 7: Qidiruv ishlashi tekshiriladi

1. Books yoki Users sahifasi ochiladi.
2. Qidiruv maydoniga nom, muallif yoki foydalanuvchi ismi yoziladi.
3. Natijalar tekshiriladi.

Kutilgan natija: qidiruv mos yozuvlarni ko'rsatadi.
