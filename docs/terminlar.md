# Terminlar

Bu faylda loyihada ishlatiladigan inglizcha va texnik terminlar tushuntiriladi.

## MVP

Minimum Viable Product. Eng sodda, lekin ishlaydigan birinchi versiya.

## Frontend

Foydalanuvchi ko'radigan interfeys qismi.

## Backend

Ma'lumotlarni saqlash, API, login va biznes qoidalar ishlaydigan server qismi.

## Desktop app

Kompyuterga o'rnatiladigan dastur.

## Electron

Web texnologiyalar orqali desktop dastur yaratish uchun framework.

## React

UI yaratish uchun JavaScript kutubxonasi.

## TypeScript

JavaScriptning type bilan ishlaydigan kuchaytirilgan varianti.

## FastAPI

Python orqali tez va sodda API yaratish uchun framework.

## API

Frontend va backend o'zaro gaplashadigan kelishilgan endpointlar.

## Endpoint

API ichidagi bitta manzil. Masalan: `GET /books`.

## Database

Ma'lumotlar saqlanadigan joy.

## SQLite

Bitta faylda ishlaydigan yengil database. Desktop MVP uchun qulay.

## PostgreSQL

Katta va professional loyihalar uchun kuchli database.

## CRUD

Create, Read, Update, Delete. Ya'ni qo'shish, ko'rish, tahrirlash, o'chirish.

## Auth

Login, logout va foydalanuvchini tekshirish jarayoni.

## Role

Foydalanuvchi turi. Masalan: admin, librarian.

## Permission

Ruxsat. Kim nima qila olishini belgilaydi.

## Borrow

Kitob berish jarayoni.

## Return

Kitob qaytarish jarayoni.

## Overdue

Qaytarish muddati o'tib ketgan kitob.

## Dashboard

Asosiy statistikalar ko'rsatiladigan bosh sahifa.

## Localization

Dasturni bir nechta tilga moslash imkoniyati.

## Translation file

UI textlar saqlanadigan til fayli. Masalan: `uz.json`, `en.json`.

## Source of truth

Loyihada eng ishonchli asosiy manba. Bu loyihada `docs/` source of truth hisoblanadi.

## Documentation driven development

Avval hujjat yozib, keyin shu hujjat asosida kod yozish usuli.

## Docs

Loyiha hujjatlari saqlanadigan papka. Talablar, schema, API va tasklar shu yerda bo'ladi.

## Task

Bajarilishi kerak bo'lgan aniq development vazifasi.

## Roadmap

Loyihani bosqichma-bosqich rivojlantirish rejasi.

## Workflow

Ish bajarish tartibi. Masalan: docs o'qish, taskni bajarish, test qilish, xulosa yozish.

## AI workflow

AI yordamida kod yozish jarayonini tartibli qilish qoidalari.

## AGENTS.md

Codex yoki boshqa AI coding assistantlar uchun umumiy loyiha qoidalari yoziladigan fayl.

## Skills

AI uchun yo'nalish bo'yicha qisqa ish qoidalari. Masalan: backend, frontend, database.

## SKILL.md

Muayyan yo'nalish bo'yicha AI amal qiladigan qoida fayli.

## Codex

Kod yozish, tahlil qilish va hujjatlarni yangilashda yordam beradigan AI coding assistant.

## AI coding assistant

Developerga kod yozish, tekshirish va tushuntirishda yordam beradigan sun'iy intellekt yordamchisi.

## Structure

Loyiha papka va fayllarining joylashish tartibi.

## Folder

Papka. Fayllarni guruhlab saqlash uchun ishlatiladi.

## File

Fayl. Kod, hujjat yoki sozlama saqlanadigan birlik.

## Module

Loyihaning alohida funksional qismi. Masalan: books, users, borrow.

## Architecture

Loyihaning umumiy tuzilishi va qismlar bir-biri bilan qanday ishlashini belgilovchi qarorlar.

## Overengineering

Oddiy muammo uchun keragidan ortiq murakkab yechim qilish.

## Enterprise

Katta tashkilotlar uchun mo'ljallangan murakkab tizimlar uslubi. Bu MVP uchun shart emas.

## Abstraction

Murakkablikni yashirish yoki umumiylashtirish usuli. Kerak bo'lsa ishlatiladi, ortiqchasi qo'shilmaydi.

## Microservice

Tizimni ko'p kichik mustaqil servisga bo'lish usuli. Bu loyiha MVP bosqichida bunday qilinmaydi.

## Cloud sync

Ma'lumotlarni internet orqali boshqa qurilmalar yoki server bilan sinxronlash.

## Barcode scanner

Kitob shtrix kodini skaner qilish qurilmasi yoki funksiyasi.

## Android

Mobil qurilmalar uchun operatsion tizim. Bu loyiha hozircha desktop MVP bo'lib qoladi.

## Multi-language

Dasturni bir nechta tilda ishlatish imkoniyati.

## Future feature

Keyingi bosqichlarda qo'shilishi mumkin bo'lgan, lekin hozirgi MVPga kirmaydigan imkoniyat.

## Python

Backend yozishda ishlatiladigan dasturlash tili.

## JavaScript

Frontend va Electron muhitida ishlatiladigan dasturlash tili.

## SQLAlchemy

Python orqali database bilan ishlash uchun ORM kutubxonasi.

## ORM

Object Relational Mapping. Koddagi objectlar bilan database jadvallarini bog'lash usuli.

## Pydantic

FastAPI'da request va response ma'lumotlarini tekshirish uchun ishlatiladigan kutubxona.

## Schema

Ma'lumot shakli va maydonlarini belgilovchi tuzilma. API yoki database uchun ishlatiladi.

## Model

Database jadvali yoki biznes obyektining koddagi ko'rinishi.

## Router

FastAPI'da endpointlarni guruhlab turadigan qism.

## Service

Biznes logika yoziladigan qatlam. Masalan, kitob berish qoidalari service ichida bo'lishi mumkin.

## Business logic

Loyihaning asosiy ish qoidalari. Masalan, mavjud nusxa 0 bo'lsa kitob berilmasligi.

## Request

Frontend yoki desktop app backendga yuboradigan so'rov.

## Response

Backend frontend yoki desktop appga qaytaradigan javob.

## Query

API so'roviga qo'shiladigan qidiruv yoki filter parametrlari. Masalan: `?q=search&page=1`.

## JSON

Frontend va backend o'rtasida ma'lumot almashish uchun ko'p ishlatiladigan format.

## Token

Login qilingandan keyin foydalanuvchini tanib olish uchun beriladigan maxsus matn.

## Access token

API'ga ruxsatli so'rov yuborish uchun ishlatiladigan token.

## JWT

JSON Web Token. Login va ruxsat ma'lumotlarini token ichida saqlash usuli.

## Password hash

Parolning xavfsiz ko'rinishi. Parol database ichida oddiy matn sifatida saqlanmaydi.

## Logout

Tizimdan chiqish jarayoni.

## Staff

Tizimda ishlaydigan xodimlar. Masalan: admin yoki librarian.

## Admin

Tizimni boshqaruvchi foydalanuvchi roli.

## Librarian

Kutubxonachi roli. Kitob berish, qaytarish va foydalanuvchilar bilan ishlaydi.

## Reader

Kitob oluvchi foydalanuvchi roli.

## GET

API'dan ma'lumot olish uchun ishlatiladigan HTTP method.

## POST

API'ga yangi ma'lumot yuborish yoki amal bajarish uchun ishlatiladigan HTTP method.

## PUT

Mavjud ma'lumotni yangilash uchun ishlatiladigan HTTP method.

## DELETE

Ma'lumotni o'chirish yoki inactive qilish uchun ishlatiladigan HTTP method.

## HTTP

Frontend, desktop app va backend o'rtasida so'rov-javob almashish protokoli.

## ID

Yozuvni aniqlash uchun ishlatiladigan unikal raqam yoki qiymat.

## Primary key

Database jadvalidagi har bir yozuvni yagona aniqlaydigan ustun.

## Foreign key

Bitta jadval yozuvini boshqa jadvaldagi yozuv bilan bog'laydigan ustun.

## Unique

Bir xil qiymat takrorlanmasligini bildiradigan database qoidasi.

## Not null

Ustun bo'sh qoldirilmasligini bildiradigan database qoidasi.

## Constraint

Database ma'lumotlari to'g'ri saqlanishi uchun qo'yiladigan qoida.

## Migration

Database schema'sini bosqichma-bosqich o'zgartirish fayli yoki jarayoni.

## Table

Database ichidagi jadval.

## Field

Jadval yoki schema ichidagi maydon.

## Type

Maydon qaysi turdagi ma'lumot saqlashini bildiradi. Masalan: string, integer, boolean.

## String

Matn turidagi ma'lumot.

## Integer

Butun son turidagi ma'lumot.

## Boolean

`true` yoki `false` qiymatini saqlaydigan ma'lumot turi.

## Datetime

Sana va vaqtni saqlaydigan ma'lumot turi.

## Text

Uzun matn saqlash uchun ishlatiladigan ma'lumot turi.

## Optional

Majburiy bo'lmagan maydon.

## Inactive

Faol emas deb belgilangan holat. Ba'zan o'chirish o'rniga ishlatiladi.

## Active

Faol holat. Masalan, hali qaytarilmagan borrow record.

## Returned

Kitob qaytarilgan holat.

## Borrow record

Kitob kimga, qachon berilgani va qachon qaytarilishi kerakligini saqlaydigan yozuv.

## Due date

Kitob qaytarilishi kerak bo'lgan sana.

## Available count

Hozir berish mumkin bo'lgan kitob nusxalari soni.

## Total count

Kitobning jami nusxalari soni.

## Category

Kitob turi yoki bo'limi. Masalan: tarix, adabiyot, dasturlash.

## ISBN

Kitobni aniqlash uchun ishlatiladigan xalqaro raqam.

## Location

Kitob qaysi javon, xona yoki joyda turganini bildiradi.

## Note

Qo'shimcha izoh maydoni.

## Created at

Yozuv yaratilgan vaqt.

## Updated at

Yozuv oxirgi marta yangilangan vaqt.

## Returned at

Kitob qaytarilgan vaqt.

## Borrowed at

Kitob berilgan vaqt.

## UI

User Interface. Foydalanuvchi ko'radigan va ishlatadigan ekranlar.

## UX

User Experience. Foydalanuvchi dasturni ishlatganda sezadigan qulaylik va tajriba.

## Component

UI ichidagi qayta ishlatiladigan kichik qism. Masalan: button, table, sidebar.

## Page

Ilovaning alohida ekrani. Masalan: LoginPage, BooksPage.

## Renderer

Electron ichida React UI ishlaydigan qism.

## Main process

Electron ilovasining asosiy jarayoni. Oyna yaratish va desktop bilan bog'liq ishlarni boshqaradi.

## Preload

Electron'da renderer va main process o'rtasida xavfsiz ko'prik vazifasini bajaradigan fayl.

## Bridge

Ikki qism o'rtasida xavfsiz aloqa yaratadigan qatlam.

## Node API

Node.js orqali fayl tizimi va operatsion tizim imkoniyatlariga kirish API'lari.

## Node integration

Electron renderer ichida Node API'larini to'g'ridan-to'g'ri ishlatish imkoniyati.

## Context isolation

Electron'da renderer va preload contextlarini ajratib, xavfsizlikni oshiradigan sozlama.

## Sidebar

Ilovaning chap yoki yon tomondagi navigatsiya qismi.

## Header

Ekranning yuqori qismi. Odatda sahifa nomi yoki asosiy amallar turadi.

## Table

Ma'lumotlarni jadval ko'rinishida ko'rsatadigan UI elementi.

## Form

Foydalanuvchi ma'lumot kiritadigan UI qismi.

## Button

Bosiladigan tugma.

## Error message

Xato yuz berganda foydalanuvchiga ko'rsatiladigan xabar.

## Loading

Ma'lumot yuklanayotganini bildiradigan holat.

## State management

Frontend ichida ma'lumot holatini boshqarish usuli.

## React state

React component ichida vaqtinchalik holat saqlash usuli.

## Context

React'da ma'lumotni ko'p componentlarga uzatish uchun ishlatiladigan mexanizm.

## API service

Frontend ichida backend API bilan ishlaydigan alohida fayl yoki funksiya.

## Build

Loyihani ishga tushirish yoki tarqatish uchun tayyor holatga keltirish jarayoni.

## Local

Developerning o'z kompyuterida ishlaydigan muhit.

## Environment

Ilova ishlaydigan muhit yoki sozlamalar to'plami.

## .env

Maxfiy yoki muhitga bog'liq sozlamalar saqlanadigan fayl.

## .env.example

`.env` fayli uchun namuna. Unda haqiqiy maxfiy qiymatlar bo'lmaydi.

## Uvicorn

FastAPI backendni local ishga tushirish uchun ishlatiladigan server.

## Manual test

Avtomatik test yozmasdan, foydalanuvchi sifatida qo'lda tekshirish.

## Checklist

Tekshirish uchun bandlar ro'yxati.

## E2E

End-to-end test. Ilovani foydalanuvchi oqimi bo'yicha boshidan oxirigacha tekshiradigan test.

## Coverage

Kodning qancha qismi testlar bilan qamrab olinganini bildiradi.

## Risk

Xato chiqishi yoki noto'g'ri ishlashi mumkin bo'lgan joy.

## Reports

Hisobotlar ekrani yoki moduli. Masalan: aktiv borrow records, overdue records.

## Advanced reports

MVPdan keyin qo'shiladigan murakkabroq hisobotlar.

## Charts

Ma'lumotlarni grafik ko'rinishida ko'rsatish elementlari.

## Dark mode

Qorong'i rangdagi UI rejimi.

## Web app

Brauzer orqali ishlaydigan ilova.

## QR code

Ma'lumotni kvadrat kod shaklida saqlaydigan belgi.

## PDF export

Ma'lumotlarni PDF faylga chiqarish funksiyasi.

## Excel export

Ma'lumotlarni Excel faylga chiqarish funksiyasi.

## Notification

Foydalanuvchiga eslatma yoki xabar yuborish funksiyasi.

## Telegram notification

Telegram orqali xabar yuborish funksiyasi.

## Email notification

Email orqali xabar yuborish funksiyasi.

## Cloud backup

Ma'lumotlarni internetdagi serverga zaxiralash.

## Multi-user server mode

Bir nechta foydalanuvchi bir server orqali ishlaydigan rejim.

## Snake case

Kodda so'zlarni pastki chiziq bilan yozish usuli. Masalan: `full_name`, `available_count`.

## username

Login qilishda ishlatiladigan foydalanuvchi nomi.

## password

Login qilishda ishlatiladigan parol.

## full_name

Foydalanuvchining to'liq ismi va familiyasi.

## phone

Foydalanuvchining telefon raqami.

## email

Foydalanuvchining elektron pochta manzili.

## role

Foydalanuvchining tizimdagi roli. Masalan: `admin`, `librarian`, `reader`.

## is_active

Foydalanuvchi yoki yozuv faol holatda ekanini bildiradigan maydon.

## access_token

Login qilingandan keyin API so'rovlari uchun ishlatiladigan token.

## user

Tizimdagi foydalanuvchi obyekti.

## users

Foydalanuvchilar jadvali yoki foydalanuvchilar API bo'limi.

## books

Kitoblar jadvali yoki kitoblar API bo'limi.

## categories

Kitob kategoriyalari saqlanadigan jadval.

## borrow_records

Kitob berish va qaytarish yozuvlari saqlanadigan jadval.

## user_id

Foydalanuvchi yozuviga bog'lanadigan ID.

## book_id

Kitob yozuviga bog'lanadigan ID.

## category_id

Kategoriya yozuviga bog'lanadigan ID.

## title

Kitob nomi.

## author

Kitob muallifi.

## description

Kitob yoki yozuv haqida qo'shimcha tavsif.

## status

Yozuv holati. Masalan: `active`, `returned`, `overdue`.

## items

API response ichida ro'yxat ma'lumotlari saqlanadigan maydon.

## total

API response ichida jami yozuvlar sonini bildiradigan maydon.

## q

Qidiruv so'zi uchun ishlatiladigan qisqa query parametri.

## page

Ro'yxatning qaysi sahifasi olinayotganini bildiradigan query parametri.

## limit

Bitta sahifada nechta yozuv qaytishini bildiradigan query parametri.

## stats

Dashboard uchun statistik ma'lumotlar.

## total_books

Dashboardda jami kitoblar sonini bildiradigan maydon.

## total_users

Dashboardda jami foydalanuvchilar sonini bildiradigan maydon.

## active_borrows

Dashboardda hozir aktiv kitob berish yozuvlari sonini bildiradigan maydon.

## overdue_borrows

Dashboardda muddati o'tgan aktiv qarzlar sonini bildiradigan maydon.

## LoginPage

Login ekrani componenti yoki sahifasi.

## DashboardPage

Asosiy statistika ko'rsatiladigan ekran componenti.

## BooksPage

Kitoblar bilan ishlash ekrani.

## UsersPage

Foydalanuvchilar bilan ishlash ekrani.

## BorrowPage

Kitob berish ekrani.

## ReturnPage

Kitob qaytarish ekrani.

## ReportsPage

Hisobotlar ekrani.

## app.tsx

React ilovasining asosiy fayllaridan biri.

## main.ts

Electron yoki TypeScript loyihasidagi asosiy ishga tushirish fayli.

## api.ts

Frontend ichida API bilan ishlash funksiyalari yoziladigan fayl.

## auth.service.ts

Login va auth API bilan ishlaydigan service fayli.

## books.service.ts

Kitoblar API bilan ishlaydigan service fayli.

## users.service.ts

Foydalanuvchilar API bilan ishlaydigan service fayli.

## borrow.service.ts

Kitob berish va qaytarish API bilan ishlaydigan service fayli.
