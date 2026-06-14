# Athreyjith J — Portfolio (React)

A React.js conversion of the original HTML/CSS portfolio.

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Fixed navigation with active link tracking
│   ├── Navbar.module.css
│   ├── Hero.jsx            # Landing section with CTA buttons
│   ├── Hero.module.css
│   ├── About.jsx           # Bio, stats, and info cards
│   ├── About.module.css
│   ├── Skills.jsx          # Skill category grid
│   ├── Skills.module.css
│   ├── Projects.jsx        # Project cards with tech pills
│   ├── Projects.module.css
│   ├── Experience.jsx      # Timeline + certifications + education
│   ├── Experience.module.css
│   ├── Contact.jsx         # Contact info links
│   ├── Contact.module.css
│   ├── Footer.jsx
│   └── Footer.module.css
├── styles/
│   └── global.css          # CSS custom properties + shared utilities
├── App.jsx                 # Root component, assembles all sections
└── main.jsx                # React DOM entry point
```

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

## ✅ Tech Stack

- **React 18** — functional components with hooks
- **Vite** — fast dev server and bundler
- **React Router v6** — BrowserRouter wrapping (ready for multi-page expansion)
- **CSS Modules** — scoped styles per component, zero className conflicts
- **Global CSS** — shared variables (colors, fonts, spacing) via CSS custom properties

## 📝 Adding Your Resume

Place your PDF at:
```
public/Athreyjith_resume.pdf
```
The download link in `Hero.jsx` points to `/Athreyjith_resume.pdf`.

## 🔧 Customization

- **Data** is co-located with each component (e.g. `projects` array in `Projects.jsx`) — easy to update
- **Colors / fonts** are all in `src/styles/global.css` CSS variables
- **New sections** → create a new component, import in `App.jsx`
