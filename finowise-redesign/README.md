# 🏦 Finowise Freedom Group — React Website

A complete, production-ready React website for **Finowise Freedom Group**, an AMFI-registered financial advisory firm.

---

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm

### Installation

```bash
# 1. Navigate into the project
cd finowise-website

# 2. Install dependencies
npm install

# 3. Start development server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view in browser.

---

## 📁 Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── TopBar.jsx        # Top announcement bar
│   ├── TopBar.css
│   ├── Navbar.jsx        # Sticky navigation with dropdowns
│   ├── Navbar.css
│   ├── HeroSlider.jsx    # 7-slide hero carousel
│   ├── HeroSlider.css
│   ├── FeatureStrip.jsx  # 3 feature boxes (red, white, teal)
│   ├── FeatureStrip.css
│   ├── FinowiseMeaning.jsx  # FIN-O-WISE brand section
│   ├── FinowiseMeaning.css
│   ├── VisionMission.jsx    # Vision & Mission section
│   ├── VisionMission.css
│   ├── WorkshopGallery.jsx  # Workshop photo slider + CTA
│   ├── WorkshopGallery.css
│   ├── USPSection.jsx       # Blueprint cards grid
│   ├── USPSection.css
│   ├── TestimonialsSlider.jsx  # Client testimonials
│   ├── TestimonialsSlider.css
│   ├── ConsultationCTA.jsx  # Teal CTA strip
│   ├── ConsultationCTA.css
│   ├── Footer.jsx           # Full footer with offices
│   └── Footer.css
│
├── pages/               # Page-level components
│   ├── HomePage.jsx     # Assembles all home sections
│   ├── InnerPage.jsx    # Template for all inner pages
│   ├── InnerPage.css
│   ├── AboutPage.jsx    # Who We Are / What We Do / Why We Do
│   ├── AboutPage.css
│   ├── BlueprintPage.jsx  # All 7 USP blueprints
│   ├── BlueprintPage.css
│   ├── ContactPage.jsx    # Contact form + offices
│   └── ContactPage.css
│
├── data/
│   └── siteData.js      # All site content (slides, USPs, testimonials, offices)
│
├── App.js               # React Router & all routes
├── index.js             # Entry point
└── index.css            # Global styles & CSS variables
```

---

## 🎨 Design System

| Token | Value | Usage |
|-------|-------|-------|
| `--red` | `#C0392B` | Primary brand color, CTAs, accents |
| `--teal` | `#1A4A4A` | Secondary brand color, nav, footer |
| `--white` | `#FFFFFF` | Backgrounds |
| `--off-white` | `#F8F9FA` | Section backgrounds |
| `--text` | `#1A1A1A` | Body text |
| `--text-muted` | `#6B7280` | Secondary text |

**Fonts:** Poppins (body/headings) + Playfair Display (italic accents)

---

## 📄 Pages

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | `HomePage` | Full homepage with slider |
| `/who-we-are` | `AboutPage` | About the company |
| `/what-we-do` | `AboutPage` | Services overview |
| `/why-we-do` | `AboutPage` | Company purpose |
| `/basic-freedom-blueprint` | `BlueprintPage` | BFB details |
| `/comprehensive-freedom-blueprint` | `BlueprintPage` | CFB details |
| `/golden-age-freedom-blueprint` | `BlueprintPage` | GAFB details |
| `/fire-blueprint` | `BlueprintPage` | FIRE details |
| `/nri-freedom-blueprint` | `BlueprintPage` | NRI blueprint |
| `/nextgen-blueprint` | `BlueprintPage` | NextGen blueprint |
| `/financial-wellness` | `BlueprintPage` | FWP details |
| `/mutual-funds` | `ProductPage` | Mutual funds |
| `/insurance` | `ProductPage` | Insurance |
| `/contact` | `ContactPage` | Contact + form |
| `*` | 404 page | Not found |

---

## 🔧 Customization

### Update Content
All site data is in `src/data/siteData.js`:
- `HERO_SLIDES` — Hero slider slides
- `USP_BLUEPRINTS` — Blueprint cards
- `TESTIMONIALS` — Client testimonials
- `OFFICES` — Office locations
- `PRODUCTS` — Product cards

### Add Real Images
Replace Unsplash URLs in `siteData.js` with your own images.

### Build for Production
```bash
npm run build
```

---

## 📞 Company Info

- **Phone:** +91 91376 54191
- **Email:** connect@finowise.in
- **AMFI ARN:** 263895
- **Offices:** Mumbai | Pune | New Delhi | Bengaluru | Varanasi
