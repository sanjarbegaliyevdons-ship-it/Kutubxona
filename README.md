# Kutubxona Tizimi

Desktop asosidagi sodda kutubxona boshqaruv tizimi.

Loyiha MVP ruhida, AI yordamida va documentation driven development asosida quriladi. Asosiy maqsad: tushunarli, ishlaydigan va keyinchalik kengaytirish mumkin bo'lgan tizim yaratish.

## Yondashuv

- `docs/` loyiha uchun source of truth: nima qurilishi shu yerda yoziladi.
- `skills/` AI workflow instructionlari: qanday qurish kerakligi shu yerda belgilanadi.
- `rules/` loyiha chegaralari: nima mumkin va nima mumkin emasligi shu yerda belgilanadi.
- Kod yozishdan oldin tegishli docs va task fayllar o'qiladi.
- MVP soddaligi saqlanadi, enterprise-level murakkablik qo'shilmaydi.
- Pharmacy loyihasidan faqat workflow tartibi va papka intizomi bo'yicha ilhom olinadi.

## Loyiha strukturasi

```txt
kutubxona/
|-- README.md
|-- AGENTS.md
|-- docs/
|-- skills/
|-- rules/
|-- changelog/
|-- idea/
|-- configs/
|-- frontend/
|-- backend/
|-- desktop/
`-- database/
```

## Papkalar vazifasi

- `docs/` -> loyiha hujjatlari, MVP scope, API, database schema, tasks va test checklistlar.
- `skills/` -> AI coding assistantlar uchun workflow instructionlari.
- `rules/` -> project, AI va coding qoidalari; MVP soddaligini saqlash uchun chegaralar.
- `frontend/` -> React/Vite UI layer. Lovable.dev orqali generatsiya qilingan UI shu yerda yuritiladi.
- `backend/` -> FastAPI backend, business logic va API.
- `desktop/` -> Electron integration uchun reserve papka.
- `database/` -> SQLite schema va database bilan bog'liq fayllar.
- `idea/` -> brainstorming, future ideas va experiments.
- `changelog/` -> loyiha o'zgarishlari va version history.
- `configs/` -> kelajakdagi configuration management uchun minimal joy.

## Development workflow

1. Avval `docs/` va kerak bo'lsa `docs/tasks/` o'qiladi.
2. Mos yo'nalish bo'yicha `skills/*/SKILL.md` tekshiriladi.
3. Minimal ishlaydigan yechim yoziladi.
4. Manual test yoki checklist orqali tekshiriladi.
5. Muhim o'zgarishlar `changelog/CHANGELOG.md`ga yozib boriladi.

## MVP maqsadi

Birinchi versiyada quyidagilar ishlashi kerak:

- Login
- Book CRUD
- User CRUD
- Borrow
- Return
- Search

Murakkab funksiyalar keyingi bosqichlarga qoldiriladi.
