# Kutubxona loyihasi uchun Codex qoidalari

Bu loyiha desktop asosidagi oddiy kutubxona boshqaruv tizimi. Asosiy maqsad: MVP darajasida tushunarli, ishlaydigan va keyinchalik kengaytirish mumkin bo'lgan tizim qurish.

## Source of truth

- `docs/` papkasi loyiha uchun asosiy manba hisoblanadi.
- Kod yozishdan oldin tegishli `docs/` fayllar va kerak bo'lsa `docs/tasks/` ichidagi task fayllar o'qilishi shart.
- Mavjud `.md` hujjatlar va o'zbekcha izohlar sababsiz o'zgartirilmaydi.
- Agar hujjat va kod o'rtasida farq bo'lsa, avval hujjatdagi talab tushuniladi, keyin minimal tuzatish qilinadi.

## Loyiha ruhi

- Loyiha sodda, o'qilishi oson va MVP uchun yetarli bo'lishi kerak.
- Pharmacy loyihasidagi tartibdan ilhom olish mumkin, lekin uni to'liq copy qilish mumkin emas.
- Enterprise overengineering, juda ko'p abstraksiya, microservice, cloud sync, barcode scanner, Android yoki multi-language kabi future feature'lar hozirgi developmentga kiritilmaydi.
- Mavjud papka structure buzilmaydi; yangi papka yoki fayl faqat aniq ehtiyoj bo'lsa qo'shiladi.

## Texnologiyalar

- Backend: FastAPI, Python, SQLAlchemy, SQLite, Pydantic.
- Frontend: React, TypeScript.
- Desktop: Electron.
- Database: SQLite.

## Ishlash tartibi

1. Avval tegishli docs va task fayllarni o'qi.
2. Kerak bo'lsa mos `skills/*/SKILL.md` qoidasini tekshir.
3. Minimal ishlaydigan yechim yoz.
4. Mavjud naming convention va folder strategiyasiga amal qil.
5. Xatoliklarni foydalanuvchiga tushunarli qilib qaytar.
6. Test yoki manual tekshiruv qadamlarini yoz.

## Javob berish talabi

Har bir task oxirida qisqa xulosa ber:

- qaysi fayllar yaratildi yoki o'zgartirildi;
- nima uchun shu o'zgarish kiritildi;
- qanday test qilinadi yoki manual tekshiriladi.

Xulosa qisqa, aniq va o'zbek tilida bo'lishi kerak.
