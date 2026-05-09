# Hafiza Amna Ghaffar — SEO Portfolio

Premium black & white Next.js portfolio. Built with Next.js 14 App Router + Tailwind CSS.

## 🚀 Setup & Deploy

### 1. Install dependencies
```bash
npm install
```

### 2. Run locally
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

### 3. Build for production
```bash
npm run build
npm start
```

### 4. Deploy to Vercel
- Push this folder to a GitHub repo
- Go to [vercel.com](https://vercel.com) → Import project
- Select your repo → Deploy (zero config needed)

## 📁 File Structure

```
portfolio/
├── app/
│   ├── layout.tsx       ← Fonts + metadata
│   ├── page.tsx         ← Main page (imports all sections)
│   └── globals.css      ← Base styles + animations
├── components/
│   ├── Navbar.tsx       ← Sticky nav with mobile menu
│   ├── Hero.tsx         ← Hero with stats
│   ├── About.tsx        ← About + contact info
│   ├── Skills.tsx       ← 6 skill categories
│   ├── Projects.tsx     ← 8 client projects (cards)
│   ├── Results.tsx      ← Metrics & outcomes
│   ├── Reviews.tsx      ← 5 client reviews
│   ├── Contact.tsx      ← Contact form + info
│   └── Footer.tsx       ← Footer
├── tailwind.config.ts
├── next.config.mjs
└── tsconfig.json
```

## 🎨 Design System
- **Colors**: ink (#0a0a0a), paper (#fafafa), smoke (#f2f2f2), ash (#e0e0e0), steel (#9e9e9e)
- **Fonts**: Playfair Display (headings) + DM Sans (body) + DM Mono (labels)
- **Max width**: 1140px centered
- **Theme**: Premium black & white, editorial minimal
