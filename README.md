# BeTheme React - Premium Multi-Purpose Website Theme

A comprehensive React theme framework inspired by Betheme, featuring 100+ ready-made website concepts for every industry.

## Features

- **10+ Industry-Specific Demos**
  - Restaurant
  - Creative Agency
  - Medical/Healthcare
  - Real Estate
  - Construction
  - Travel & Tourism
  - Education
  - Law Firm
  - Fitness & Gym
  - E-commerce

- **Modern Tech Stack**
  - React 18+
  - Vite for blazing-fast development
  - React Router for seamless navigation
  - Framer Motion for smooth animations
  - Responsive design with CSS variables

- **Professional Components**
  - Reusable Button, Card, Hero, Section components
  - Dynamic Navbar with mobile menu
  - Feature-rich Footer
  - Animation-heavy design
  - Image-focused layouts

- **Design Philosophy**
  - Variety: Multiple layouts for different industries
  - Speed: Optimized performance
  - Scalability: Easy to extend and customize
  - Reusability: Component-based architecture

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view it in your browser.

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Button.jsx
│   ├── Card.jsx
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── Hero.jsx
│   └── Section.jsx
├── demos/              # Industry-specific demos
│   ├── Restaurant/
│   ├── Agency/
│   ├── Medical/
│   ├── RealEstate/
│   ├── Construction/
│   ├── Travel/
│   ├── Education/
│   ├── Law/
│   ├── Fitness/
│   └── Ecommerce/
├── pages/              # Main pages
│   └── HomePage.jsx
├── App.jsx             # Main app component
├── main.jsx            # Entry point
└── index.css           # Global styles
```

## Customization

### Color Scheme

Edit CSS variables in `src/index.css`:

```css
:root {
  --primary-600: #0284c7;
  --neutral-900: #171717;
  /* ... more variables */
}
```

### Adding New Demos

1. Create a new folder in `src/demos/YourDemo/`
2. Add your demo components
3. Register the route in `src/App.jsx`
4. Add demo card to `src/pages/HomePage.jsx`

### Component Props

#### Button
```jsx
<Button 
  variant="primary|secondary|outline|ghost|white|gradient"
  size="sm|md|lg|xl"
  icon={<Icon />}
  iconPosition="left|right"
/>
```

#### Hero
```jsx
<Hero
  title="Your Title"
  subtitle="Subtitle"
  description="Description text"
  image="/path/to/image.jpg"
  buttons={[{ label: 'Click Me', variant: 'primary' }]}
  height="default|tall|medium|compact"
/>
```

#### Section
```jsx
<Section
  title="Section Title"
  subtitle="Subtitle"
  description="Description"
  background="white|gray|dark|gradient|primary"
  padding="default|sm|lg|xl"
>
  {/* Your content */}
</Section>
```

## Responsive Design

All components are fully responsive with breakpoints:
- Desktop: 1200px+
- Tablet: 768px - 1199px
- Mobile: < 768px

## Animations

Powered by Framer Motion for:
- Page transitions
- Scroll animations
- Hover effects
- Interactive elements

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is for demonstration purposes. Customize and use as needed for your projects.

## Credits

- Images: [Unsplash](https://unsplash.com)
- Icons: [Lucide React](https://lucide.dev) & [React Icons](https://react-icons.github.io)
- Fonts: [Google Fonts](https://fonts.google.com)

## Support

For issues and questions, please open an issue in the repository.

---

**Built with ❤️ using React & Vite**
