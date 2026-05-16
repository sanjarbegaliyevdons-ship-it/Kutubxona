# Skills papkasi

`skills/` papkasi AI coding assistantlar uchun yo'nalish bo'yicha qisqa ish qoidalarini saqlaydi.

Bu papka loyiha architecture'ni murakkablashtirish uchun emas. Uning vazifasi AI bir xil tartibda, MVP chegarasidan chiqmasdan va mavjud docs ruhiyatini saqlagan holda ishlashiga yordam berish.

## Nima uchun kerak

- backend, frontend, desktop, database, testing va documentation ishlarini tartibga solish;
- kod yozishdan oldin qaysi hujjatlarni o'qish kerakligini eslatish;
- loyiha soddaligini va MVP focus'ni saqlash;
- pharmacy kabi tartibli workflowdan ilhom olish, lekin uni copy qilmaslik.

## AI workflow qanday ishlaydi

1. Avval tegishli `docs/` va `docs/tasks/` fayllar o'qiladi.
2. Keyin mos `skills/*/SKILL.md` qoidasi tekshiriladi.
3. Kod yoki hujjat minimal, tushunarli va mavjud structure'ga mos qilib yoziladi.
4. Task oxirida nima o'zgargani va qanday tekshirish kerakligi qisqa yoziladi.

## Skills va docs farqi

- `docs/` -> nima qurilmoqda: scope, talablar, API, database, UI va testlar.
- `skills/` -> qanday quriladi: AI ishlash tartibi, kod yozish qoidalari va yakuniy tekshiruv.
- Qisqa qilib: `docs = what is being built`, `skills = how to build`.

Har bir `SKILL.md` alohida yo'nalish uchun amaliy instruction sifatida ishlatiladi.
