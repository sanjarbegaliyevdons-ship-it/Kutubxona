# Testing skill

Bu skill MVP testing va tekshiruv checklistlarini yozishda ishlatiladi.

## Avval o'qiladigan hujjatlar

- `docs/03_mvp_scope.md`
- `docs/11_test_checklist.md`
- tegishli `docs/tasks/*.md` fayli

## Asosiy qoidalar

- Testlar MVP risklariga mos bo'lsin.
- Har doim eng muhim oqim tekshiriladi: `login -> kitob qo'shish -> foydalanuvchi qo'shish -> kitob berish -> kitob qaytarish`.
- Backend uchun endpoint va service darajasida oddiy testlar yoziladi.
- Frontend uchun manual checklist yoki mavjud test setup bo'lsa component test yoziladi.
- Database uchun schema va borrow/return consistency tekshiriladi.

## Minimal checklist

- App ishga tushadi.
- Login ishlaydi.
- Kitob qo'shish, tahrirlash, o'chirish ishlaydi.
- Foydalanuvchi qo'shish, tahrirlash, o'chirish ishlaydi.
- Kitob berish va qaytarish oqimi ishlaydi.
- Qidiruv asosiy maydonlar bo'yicha ishlaydi.
- Xato holatlar foydalanuvchiga tushunarli ko'rsatiladi.

## Nima qilinmaydi

- MVP boshida juda og'ir E2E infrastructure majburiy qilinmaydi.
- 100% coverage maqsad qilib olinmaydi.
- Test uchun production logic murakkablashtirilmaydi.

## Task yakuni

Har testing task oxirida:

- qaysi testlar yozildi yoki qaysi checklist bajarildi;
- testni ishga tushirish komandasi;
- hali qolgan risklar bo'lsa qisqa yoz.
