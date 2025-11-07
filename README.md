# ELOI Consulting - Import & Export Website

A modern, responsive Next.js website for ELOI Consulting's import and export services.

## Features

- **Next.js 14**: Built with the latest Next.js App Router
- **React Components**: Modular, reusable component architecture
- **Responsive Design**: Fully responsive layout that works on all devices
- **Modern UI**: Clean, professional design using the ELOI brand colors
- **Smooth Animations**: Engaging scroll animations and transitions
- **Mobile Menu**: Hamburger menu for mobile devices
- **Contact Form**: Functional contact form with validation
- **Fast Performance**: Optimized for speed and SEO

## Technology Stack

- **Next.js 14** - React framework
- **React 18** - UI library
- **CSS Modules** - Styling (global CSS)
- **Google Fonts** - Inter font family

## Color Scheme

Based on the ELOI Consulting logo:
- **Primary Blue**: #1E90FF (used for primary actions and accents)
- **Accent Red**: #FF1744 (used for secondary accents)
- **Background**: #000000 (black background)
- **Text**: White and light gray for readability

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, or pnpm

### Installation

1. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

2. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── layout.js      # Root layout with metadata
│   ├── page.js        # Home page
│   └── globals.css    # Global styles
├── components/
│   ├── Navbar.js      # Navigation component
│   ├── Hero.js        # Hero section
│   ├── Services.js    # Services section
│   ├── About.js       # About section
│   ├── Contact.js     # Contact form section
│   └── Footer.js      # Footer component
├── next.config.js     # Next.js configuration
├── package.json       # Dependencies
└── README.md          # This file
```

## Sections

- **Hero Section**: Eye-catching introduction with call-to-action buttons
- **Services**: Six key services displayed in a grid with animations
- **About**: Company information and statistics
- **Contact**: Contact information and inquiry form
- **Footer**: Additional links and company information

## Customization

To customize the website:
- Update contact information in `components/Contact.js` and `components/Footer.js`
- Modify colors in `app/globals.css` (CSS variables in `:root`)
- Adjust content in respective component files
- Add or remove services in `components/Services.js`
- Update metadata in `app/layout.js`

## Deployment

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out the [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.

## License

© 2024 ELOI Consulting. All rights reserved.
