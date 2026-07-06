# Anton Boiler Bangladesh — Official representative Website

A premium, localized industrial showcase and product catalog website for **Anton Boiler Bangladesh**, positioned as the Official Bangladesh Representative.

This website is a production-ready Single Page Application (SPA) utilizing Vite, React, TypeScript, and Tailwind CSS (v4) with fully localized fuel-type and industrial compliance marketing copy targeted at the Bangladeshi garments (RMG), agro-industrial, rice milling, pharmaceutical, and construction block sectors.

## 🚀 Technology Stack
- **Framework**: [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Bundler**: [Vite 8](https://vite.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Hosting Ready**: [Vercel](https://vercel.com/) (includes routing optimization config)

## 📋 Features
- **🇺🇳 Localized Content**: Positioned around Bangladesh-specific industrial demands (RMG, Rice Mills, AAC Block Autoclaves).
- **💡 Fuel Adaptability Pitch**: Prominently highlights dual-fuel systems (gas/diesel) and agricultural biomass (rice husk, jute sticks, bagasse) thermal setups.
- **📜 Regulatory Compliance**: Strong focus on Office of Chief Inspector of Boilers certification parameters.
- **🔥 Exact Specifications**: Authentic models, capacity constraints, temperature details, and target operations directly extracted from `antonboiler.com`.
- **✉️ Direct Lead Capture**: Seamless input forms that pre-format technical proposals and redirect directly to the representative's WhatsApp hotline (+880 1941-646278).
- **📱 Responsive Layout**: Premium dark-theme industrial aesthetics with full mobile adaptability and micro-interactions.

---

## 🛠️ Local Development

### 1. Installation
Clone the repository, enter the directory, and install dependencies:
```bash
git clone https://github.com/munim430-ai/antonboilers.git
cd antonboilers
npm install
```

### 2. Run Dev Server
Launch the development environment:
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:5173`.

### 3. Build for Production
Generate the optimized static assets:
```bash
npm run build
```
This outputs all compiled bundles and self-contained static assets directly into the `/dist` directory.

---

## ☁️ Vercel Deployment Notes

The project is structured to deploy smoothly on Vercel as a frontend-only static site.

### Option 1: Vercel CLI (Recommended)
1. Run `npm install -g vercel` to install the Vercel CLI globally.
2. Navigate to your project folder and run `vercel`.
3. Follow the CLI wizard to link the project and publish a preview.
4. Deploy to production using: `vercel --prod`.

### Option 2: Git Integration
1. Import the repository on the [Vercel Dashboard](https://vercel.com).
2. Set the framework preset to **Vite**.
3. Keep the default Build Command: `npm run build` and Output Directory: `dist`.
4. Click **Deploy**. Vercel will automatically trigger rebuilds whenever changes are pushed to your main branch.
