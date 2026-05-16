# Database skill

Bu skill SQLite schema, model va migration ishlarida ishlatiladi.

## Avval o'qiladigan hujjatlar

- `docs/03_mvp_scope.md`
- `docs/08_database_schema.md`
- `docs/07_project_rules_ai_uchun.md`
- tegishli `docs/tasks/*.md` fayli

## Asosiy qoidalar

- Hozirgi database SQLite bo'ladi.
- Schema `docs/08_database_schema.md` bilan mos bo'lishi kerak.
- Jadval va ustun nomlari tushunarli bo'lsin.
- MVP uchun kerakli constraintlar qo'shiladi: primary key, foreign key, unique, not null.
- Migrationlar kichik va ketma-ket bo'lsin.

## Tavsiya qilingan structure

```txt
database/
  migrations/
  schema.sql
```

Backend SQLAlchemy model ishlatsa, model va schema bir-biriga mos saqlanadi.

## Ma'lumot yaxlitligi

- Borrow/return oqimida kitob statusi va active borrow yozuvi bir-biriga zid bo'lmasin.
- Delete qilishda bog'liq ma'lumotlar bor-yo'qligi tekshiriladi.
- Sana maydonlari aniq formatda saqlanadi.

## Nima qilinmaydi

- PostgreSQL hozircha majburiy qilinmaydi.
- Murakkab migration framework shart emas, lekin loyiha tanlasa yengil ishlatiladi.
- Analytics yoki audit log kabi future feature'lar MVPga qo'shilmaydi.

## Task yakuni

Har database task oxirida:

- qaysi jadval yoki ustunlar qo'shilgani;
- migration yoki schema qanday ishga tushirilishi;
- oddiy tekshiruv SQL yoki manual test qadamlarini yoz.
