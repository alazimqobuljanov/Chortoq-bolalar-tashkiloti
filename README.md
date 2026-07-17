# Bolalar Harakati — Chortoq tumani (Next.js)

Asl statik HTML/CSS/JS sayt asosida qurilgan, professional arxitekturaga
ega **Next.js 14 (App Router) + TypeScript + Tailwind CSS** versiyasi.

## Texnologiyalar

- **Next.js 14** — App Router, Server/Client Components, `next/font`,
  `next/image`
- **TypeScript** — `strict` rejim yoqilgan
- **Tailwind CSS** — brend ranglari/shriftlari `tailwind.config.ts`da
  markazlashgan design-token sifatida saqlangan
- **Firebase (Firestore)** — ixtiyoriy backend, `NEXT_PUBLIC_FIREBASE_*`
  environment o'zgaruvchilari orqali ulanadi

## Loyihani ishga tushirish

```bash
npm install
cp .env.local.example .env.local   # so'ng qiymatlarni to'ldiring
npm run dev
```

Brauzerda: http://localhost:3000 — asosiy sahifa, http://localhost:3000/admin — admin panel.

## Papka tuzilmasi

```
src/
  app/
    layout.tsx          # global <html>, shriftlar, SEO metadata
    page.tsx             # bosh sahifa — bo'limlarni yig'adi
    globals.css           # Tailwind + dizayn tokenlari
    admin/
      layout.tsx          # noindex metadata
      page.tsx             # login gate <-> dashboard
  components/
    Navbar.tsx, Hero.tsx, Stats.tsx, About.tsx, Directions.tsx,
    TestSection.tsx, ApplicationForm.tsx, Footer.tsx, Toast.tsx
    admin/
      AdminLogin.tsx, AdminDashboard.tsx
  lib/
    directions.ts   # 9 ta yo'nalish — yagona manba (single source of truth)
    quiz.ts          # test savollari
    firebase.ts      # Firebase client init (env-based)
    types.ts
public/
  img/               # yo'nalish rasmlari
```

## Xavfsizlik — MUHIM

Asl loyihada (va bu portning demo admin login'ida ham) admin autentifikatsiyasi
**faqat brauzer tomonida** tekshiriladi. Bu ishlab chiqarish (production) uchun
YETARLI EMAS — har qanday kishi Developer Tools orqali admin panelni chetlab
o'tishi va agar Firestore qoidalari ochiq bo'lsa, barcha ma'lumotlarni
o'qishi/o'zgartirishi mumkin.

**Productionga chiqarishdan oldin albatta bajaring:**

1. **Firebase Authentication** (yoki NextAuth.js) orqali haqiqiy login tizimi
   qo'shing — parolni frontendda solishtirish o'rniga.
2. **Firestore Security Rules** yozing — masalan:
   ```
   match /applications/{doc} {
     allow read, write: if request.auth != null && request.auth.token.admin == true;
   }
   ```
3. Umumiy foydalanuvchilar uchun ariza yuborish yo'lini **Route Handler**
   (`src/app/api/applications/route.ts`) orqali serverga o'tkazing va u yerda
   validatsiya + rate-limiting qo'shing — Firestore'ga to'g'ridan-to'g'ri
   client yozishidan ko'ra xavfsizroq.
4. Demo login parolini hech qachon `.env.local`dan tashqarida (masalan, git
   tarixida) saqlamang.

`src/components/admin/AdminLogin.tsx` faylida shu ogohlantirish kod izohi
sifatida ham qoldirilgan.

## Deploy

Loyiha [Vercel](https://vercel.com)ga bir necha daqiqada joylanadi:

```bash
npm i -g vercel
vercel
```

Environment o'zgaruvchilarini (`.env.local.example`dagi ro'yxat) Vercel
loyihasining "Settings → Environment Variables" bo'limida qo'shing.

## Kelgusi qadamlar (tavsiya)

- `src/app/api/applications/route.ts` — ariza yuborishni serverga ko'chirish
- Firebase Authentication bilan admin login'ni almashtirish
- EmailJS yoki server-side email yuborish (masalan, Resend) integratsiyasi
- Playwright bilan avtomatik E2E testlar
