# Sidik Saepudin - Portfolio Website

A modern, responsive portfolio website built with React, Vite, and TailwindCSS. Features a dark theme, smooth animations, multi-language support (English/Indonesian), and Docker deployment.

## Features

- **Modern Design**: Clean, professional dark theme with blue accents
- **Responsive**: Fully mobile-responsive layout
- **Animations**: Smooth scroll animations powered by Framer Motion
- **Multi-language**: Support for English and Indonesian with easy toggle
- **Contact Options**: Email form, WhatsApp integration, and social links
- **Docker Ready**: Production-ready Docker configuration with Nginx

## Tech Stack

| Category | Technologies |
|----------|-------------|
| Frontend | React 18, Vite 5 |
| Styling | TailwindCSS 3 |
| Animations | Framer Motion |
| Icons | React Icons (Feather, Simple Icons) |
| Deployment | Docker, Nginx |

## Project Structure

```
portofolio/
├── src/
│   ├── components/
│   │   ├── layout/          # Header, Footer
│   │   ├── sections/        # Hero, About, Skills, Experience, Projects, Contact
│   │   └── ui/              # Reusable UI components (Card, Button, SectionTitle)
│   ├── context/
│   │   └── LanguageContext.jsx  # Multi-language support
│   ├── data/
│   │   ├── profile.js       # Personal information and content
│   │   └── translations.js  # EN/ID translations
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/
│   └── assets/              # Profile image location
├── Dockerfile
├── docker-compose.yml
├── nginx.conf
└── package.json
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Docker (optional, for containerized deployment)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/cdix13/portofolio.git
cd portofolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

### Building for Production

```bash
npm run build
npm run preview  # Preview the production build
```

## Docker Deployment

### Using Docker Compose (Recommended)

```bash
# Build and run
docker-compose up --build

# Run in background
docker-compose up -d --build

# Stop
docker-compose down
```

The site will be available at [http://localhost:3000](http://localhost:3000)

### Using Docker CLI

```bash
# Build the image
docker build -t sidik-portfolio .

# Run the container
docker run -p 3000:80 sidik-portfolio
```

## Customization

### Update Personal Information

Edit `src/data/profile.js` to update:
- Name, title, and contact information
- Social media links
- Work experience and achievements
- Skills and technologies
- Projects

### Add Profile Photo

1. Place your image in `public/assets/profile.jpg`
2. Edit `src/components/sections/About.jsx`
3. Uncomment the `<img>` tag and remove the placeholder

### Modify Translations

Edit `src/data/translations.js` to:
- Update existing translations
- Add new language sections
- Modify content for different languages

### Change Theme Colors

Edit `tailwind.config.js` to customize:
- Primary accent color (currently blue-500)
- Background colors
- Text colors

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |

## Environment Variables

No environment variables are required for basic functionality. For advanced features:

| Variable | Description |
|----------|-------------|
| `VITE_GA_ID` | Google Analytics ID (optional) |

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the [MIT License](LICENSE).

## Contact

**Sidik Saepudin**
- Email: sidiksaepudin13@gmail.com
- LinkedIn: [sidik-saepudin-b4845913a](https://www.linkedin.com/in/sidik-saepudin-b4845913a)
- GitHub: [cdix13](https://github.com/cdix13)
- WhatsApp: [+62 856 5969 1189](https://wa.me/6285659691189)

---

Built with React + Vite + TailwindCSS
