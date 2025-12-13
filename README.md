# Company Profile Website

Website company profile yang simple, elegant, dan minimalis dibuat dengan React, Vite, dan TypeScript.

## Fitur

- ✨ Design modern dan minimalis
- 🎨 Gradient colors yang elegant
- 📱 Fully responsive untuk semua device
- ⚡ Performance optimal dengan Vite
- 🔤 Typography yang clean dengan Inter font
- 🎭 Smooth animations dan transitions
- 💼 Sections lengkap: Hero, About, Services, Portfolio, Contact, Footer

## Tech Stack

- **React 18** - UI Library
- **TypeScript** - Type Safety
- **Vite** - Build Tool
- **CSS3** - Styling dengan custom properties

## Instalasi

1. Install dependencies:
```bash
npm install
```

2. Jalankan development server:
```bash
npm run dev
```

3. Build untuk production:
```bash
npm run build
```

4. Preview production build:
```bash
npm run preview
```

## Struktur Project

```
company/
├── src/
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Navbar.css
│   │   ├── Hero.tsx
│   │   ├── Hero.css
│   │   ├── About.tsx
│   │   ├── About.css
│   │   ├── Services.tsx
│   │   ├── Services.css
│   │   ├── Portfolio.tsx
│   │   ├── Portfolio.css
│   │   ├── Contact.tsx
│   │   ├── Contact.css
│   │   ├── Footer.tsx
│   │   └── Footer.css
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Customization

### Colors
Edit CSS variables di `src/index.css`:
```css
:root {
  --color-primary: hsl(220, 70%, 50%);
  --color-secondary: hsl(280, 60%, 50%);
  --color-accent: hsl(340, 80%, 55%);
}
```

### Content
Edit konten di masing-masing component file di folder `src/components/`.

## License

MIT
