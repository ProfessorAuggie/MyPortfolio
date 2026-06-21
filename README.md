# 📓 Vaibhav Kushwaha | Hand-Drawn Sketchbook Portfolio

A premium, interactive developer portfolio and statistics dashboard designed as a hand-drawn sketchbook notebook. It features clean paper grid lines, pencil sketch drawings, post-it note navigation tabs, custom SVG graphics, and interactive developer case studies.

✨ **Live Site**: [https://professor-auggie.vercel.app/](https://professor-auggie.vercel.app/)

---

## 🚀 Key Features

* **Creative Sketchbook Theme**: High-fidelity sketch layouts with realistic paper backgrounds, hand-drawn grid lines, margins, and custom vector illustrations.
* **Interactive Project Cards**: 
  - Dynamic showcase featuring cards with integrated vector logos.
  - Hover/tap overlay case study panels showing Problem, Architectural Solution, and Key Features.
  - Fully responsive grid layout that adapts cleanly to both laptop and mobile viewports.
* **Executive Leadership Timeline**: Interactive C Square Club timeline, including banners for squid game coding geeks hack, tech conferences, and a scrollable roster of the 64 original team members.
* **Dark & Light Themes**: Smooth CSS transition toggles that seamlessly sync the handwriting notebook pages with your system theme preference.
* **Developer Stats Dashboard**: Automatic caching of live stats sourced from coding profiles (LeetCode, GitHub, Codolio).
* **Responsive Title/Link Handling**: Touch-target friendly actions and links that wrap fluidly on smaller viewports, eliminating layout clipping.
* **Fully Accessible**: Implements keyboard accessibility navigation, ARIA-compliant markup, and semantic structures.

---

## 🛠️ Technology Stack

* **Core**: [Next.js 15+](https://nextjs.org/) (App Router), [React](https://react.dev/), [TypeScript](https://www.typescriptlang.org/)
* **Styling**: [Tailwind CSS](https://tailwindcss.com/)
* **Icons**: [Lucide React](https://lucide.dev/)
* **Fonts**: [Geist](https://vercel.com/font), [Kalam](https://fonts.google.com/specimen/Kalam) (cursive handwriting font)
* **Deployment**: [Vercel](https://vercel.com/)

---

## 💻 Local Setup & Development

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed (LTS version recommended).

### 2. Clone the Repository
```bash
git clone https://github.com/ProfessorAuggie/MyPortfolio.git
cd MyPortfolio
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### 5. Build for Production
To build and compile the optimized production bundle:
```bash
npm run build
```

---

## 📁 File Structure

* `src/app/` - Next.js App Router pages (Home, Resume, API routes).
* `src/components/` - Reusable UI sections (Hero, About, Skills, Projects, Navbar, CodingProfiles).
* `src/data/` - Single-source-of-truth portfolio data (`portfolio.ts` including bio, experiences, skills, projects, and C Square Club team roster).
* `public/assets/` - Static assets, screenshot previews, and SVG logos.

---

## 📄 License
This project is licensed under the MIT License. Created by [Vaibhav Kushwaha](https://www.linkedin.com/in/professorauggie/).

