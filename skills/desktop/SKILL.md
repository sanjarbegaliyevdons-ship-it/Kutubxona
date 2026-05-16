# Desktop skill

Bu skill Electron desktop app qismini yozishda ishlatiladi.

## Avval o'qiladigan hujjatlar

- `docs/03_mvp_scope.md`
- `docs/07_project_rules_ai_uchun.md`
- `docs/10_frontend_desktop_tuzilma.md`
- tegishli `docs/tasks/*.md` fayli

## Asosiy qoidalar

- Loyiha MVP desktop app bo'lib qoladi.
- Electron faqat desktop oynani, preload xavfsiz bridge'ni va renderer bilan bog'lanishni boshqaradi.
- Renderer UI React + TypeScript orqali yoziladi.
- Backend FastAPI alohida ishlasa, desktop app unga oddiy HTTP orqali ulanadi.
- Desktop configlar minimal va tushunarli bo'lsin.

## Tavsiya qilingan structure

```txt
desktop/
  src/
    main/
    renderer/
    preload/
```

## Xavfsizlik

- `nodeIntegration` o'chirilgan bo'lishi afzal.
- `contextIsolation` yoqilgan bo'lishi kerak.
- Renderer ichida Node API to'g'ridan-to'g'ri ishlatilmaydi.
- Preload faqat kerakli minimal API'larni ochadi.

## Nima qilinmaydi

- Auto update, installer, signing kabi release feature'lar MVP boshida majburiy emas.
- Mobile yoki Android build qo'shilmaydi.
- App ichiga keraksiz browser-like feature'lar qo'shilmaydi.

## Task yakuni

Har desktop task oxirida:

- Electron main/preload/renderer fayllaridagi o'zgarishlar;
- appni ishga tushirish komandasi;
- oynani manual tekshirish qadamlarini yoz.
