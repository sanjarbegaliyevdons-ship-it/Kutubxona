# Backend skill

Bu skill FastAPI backend kodini yozishda ishlatiladi.

## Avval o'qiladigan hujjatlar

- `docs/03_mvp_scope.md`
- `docs/05_modullar.md`
- `docs/07_project_rules_ai_uchun.md`
- `docs/09_api_contract.md`
- tegishli `docs/tasks/*.md` fayli

## Asosiy qoidalar

- Backend MVP uchun sodda FastAPI app bo'lsin.
- Router, schema, model va service qatlamlari kerak bo'lsa ajratiladi, lekin ortiqcha abstraction qilinmaydi.
- API endpointlar `docs/09_api_contract.md` bilan mos bo'lishi kerak.
- Request va response uchun Pydantic schema ishlatiladi.
- Database bilan ishlash SQLAlchemy orqali qilinadi.
- Xatoliklarda foydalanuvchi tushunadigan Uzbekcha yoki aniq English technical message qaytariladi.

## Tavsiya qilingan structure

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

Bu structure majburiy katta architecture emas. Faqat modul kattalashsa ishlatiladi.

## Nima qilinmaydi

- Microservice qo'shilmaydi.
- Redis, Kafka, Celery, Kubernetes majburiy qilinmaydi.
- Hozircha cloud sync yoki external auth qo'shilmaydi.
- MVP uchun kerak bo'lmagan generic framework yozilmaydi.

## Task yakuni

Har backend task oxirida:

- yaratilgan yoki o'zgartirilgan fayllar;
- endpointlar ro'yxati;
- `uvicorn` bilan ishga tushirish yoki manual test qadamlarini yoz.
