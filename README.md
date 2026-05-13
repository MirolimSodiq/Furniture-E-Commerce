# Woodline Style — Premium Mebel E-Commerce

Yuqori sifatli mebel do'koni — Next.js 15, TypeScript, Tailwind CSS 4, Framer Motion bilan qurilgan.

## 🚀 Ishga tushirish

### 1. Node.js va npm o'rnating
Agar npm ishlamasa, Node.js ni qayta o'rnating:
```bash
# nvm orqali
nvm install 22
nvm use 22

# yoki to'g'ridan-to'g'ri nodejs.org dan
```

### 2. Bog'lanishlarni o'rnating
```bash
cd woodline-style
npm install
```

### 3. Development serverni ishga tushiring
```bash
npm run dev
```

Brauzerda oching: [http://localhost:3000](http://localhost:3000)

## 📁 Loyiha Strukturasi

```
src/
├── app/             # Next.js App Router sahifalari
├── components/
│   ├── layout/      # Header, Footer
│   ├── home/        # Bosh sahifa komponentlari
│   ├── product/     # Mahsulot komponentlari
│   ├── cart/        # Savat komponentlari
│   └── ui/          # Qayta ishlatiladigan UI
├── store/           # Zustand state management
├── types/           # TypeScript tiplar
└── lib/             # API va utility funksiyalar
```

## 🎨 Texnologiyalar

- **Next.js 15** — App Router, SSR/SSG
- **TypeScript** — Type safety
- **Tailwind CSS 4** — Styling
- **Framer Motion** — Animatsiyalar
- **Zustand** — State management
- **Lucide React** — Ikonalar

## 📦 Deploy

- **Frontend**: Vercel
- **CMS**: Strapi on Railway
- **Database**: Supabase
- **Images**: Cloudinary
