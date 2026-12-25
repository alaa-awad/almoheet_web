# المحيط | AL MOHEET — Company Website

A modern, responsive, bilingual (Arabic RTL / English LTR) company website built with React + Vite and driven entirely by JSON configuration files.

## Project Structure

```
almoheet-web/
├── public/
│   ├── images/              # Logo, hero/about visuals, project covers & screenshots
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Services.jsx
│   │   ├── Projects.jsx
│   │   ├── ProjectDetails.jsx
│   │   ├── Statistics.jsx
│   │   ├── WhyChooseUs.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── Icon.jsx
│   │   ├── SmartImage.jsx
│   │   └── SiteContext.jsx
│   ├── data/
│   │   ├── settings.json    # Colors, contact info, images, stats, social links, project URLs
│   │   ├── ar.json          # All Arabic content (default language, RTL)
│   │   └── en.json          # All English content (LTR)
│   ├── styles/
│   │   ├── tokens.css
│   │   ├── global.css
│   │   ├── sections.css
│   │   └── animations.css
│   ├── App.jsx
│   └── main.jsx
└── package.json
```

## Managing Content Without Editing Code

1. **Brand, Colors & Contact (`src/data/settings.json`)**
   - `brand.logoUrl` / `brand.logoLightUrl`: Replace with your original AL MOHEET logo file path (e.g. `/images/my-logo.png`) or an external URL.
   - `colors`: Edit any brand hex color — CSS custom properties update automatically.
   - `contact.email` & `contact.location`: Hidden automatically when empty. Fill them in to display them in Contact & Footer.
   - `contact.contactFormEndpoint`: Empty by default. The contact form honestly directs validated inquiries to WhatsApp. Add a real backend endpoint URL (accepting JSON `POST`) to submit directly instead.
   - `social`: Only social platforms with a non-empty `url` are displayed.
   - `statistics`: Any statistic with `value: null` is automatically hidden. Currently shows only verified counts (`publishedApps: 3`, `availableServices: 7`).
2. **Images & Screenshots**
   - Put images in `public/images/` or use external URLs, then update `images.*`, `servicesConfig.*.image`, or `projectsConfig.*.cover` / `projectsConfig.*.screenshots` in `src/data/settings.json`.
3. **Arabic & English Copy (`src/data/ar.json`, `src/data/en.json`)**
   - Every visible heading, label, button, service description, project description, form error, and SEO meta tag is read from these two files.

## Development

```bash
npm install
npm run dev
npm run build
npm run preview
```
