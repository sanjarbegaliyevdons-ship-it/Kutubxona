# Frontend skill

Bu skill React + TypeScript renderer UI kodini yozishda ishlatiladi.

## Avval o'qiladigan hujjatlar

- `docs/03_mvp_scope.md`
- `docs/07_project_rules_ai_uchun.md`
- `docs/10_frontend_desktop_tuzilma.md`
- tegishli `docs/tasks/*.md` fayli

## Asosiy qoidalar

- UI desktop kutubxona tizimi uchun sodda va tushunarli bo'lsin.
- O'zbekcha UI textlar ishlatiladi.
- MVP ichidagi oqimlar birinchi o'rinda: login, kitoblar, foydalanuvchilar, berish, qaytarish, qidirish.
- Componentlar kichik va aniq vazifali bo'lsin.
- State management oddiy React state yoki kerak bo'lsa yengil context bilan hal qilinadi.
- API chaqiriqlari alohida service fayllarga chiqariladi.
- Role-based UI mavjud design systemni buzmasin: admin/kutubxonachi operation ekranlari saqlanadi, foydalanuvchi esa limited sidebar va read/request flow ko'radi.

## Tavsiya qilingan structure

```txt
desktop/
  src/
    renderer/
      components/
      pages/
      services/
      translations/
```

## UI qoidalari

- Forma label va button matnlari aniq bo'lsin.
- Jadval, qidiruv va filterlar MVP uchun yetarli darajada ishlasin.
- Desktop oynada ishlash qulay bo'lishi kerak.
- Responsive web app asosiy maqsad emas, lekin layout buzilib ketmasin.

## Nima qilinmaydi

- Landing page qilinmaydi.
- Murakkab design system yoki animation framework majburiy qo'shilmaydi.
- Hozircha English language yoki multi-language UI asosiy developmentga kiritilmaydi.

## Task yakuni

Har frontend task oxirida:

- qaysi page yoki componentlar yaratildi;
- qaysi API service ishlatildi;
- manual UI test qadamlarini yoz.
