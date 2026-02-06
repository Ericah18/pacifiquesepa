# ABC Company Website - Modern React & Tailwind CSS Application

A modern, responsive website for ABC Company built with ReactJS, Tailwind CSS, and React Router for client-side routing.

## Project Overview

This project is a complete modernization of the ABC Company website using modern web development techniques. The application features a clean, responsive design that works seamlessly across all screen sizes (mobile, tablet, and desktop).

**Deployed Live:** [View on Vercel](#) (Add your Vercel link here)

## Features

✅ **Responsive Design** - Mobile-first approach with Tailwind CSS responsive utilities  
✅ **Multiple Pages** - Home, About, Services, Contact, and 404 Not Found pages  
✅ **Client-Side Routing** - Smooth navigation with React Router v6  
✅ **Modern UI** - Clean, professional design with consistent branding  
✅ **Contact Form** - Functional contact form with form handling  
✅ **SEO Friendly** - Semantic HTML structure  
✅ **Performance Optimized** - Fast load times with Vite  

## Technologies Used

- **React 19.2.0** - UI Framework with functional components and hooks
- **React Router DOM v6** - Client-side routing
- **Tailwind CSS 4.1.18** - Utility-first CSS framework
- **Vite 7.2.4** - Build tool and dev server
- **JavaScript ES6+** - Modern JavaScript

## Project Structure

```
win/
├── src/
│   ├── components/
│   │   ├── Header.jsx      # Navigation bar component
│   │   ├── Footer.jsx      # Footer component
│   │   └── Navigation.jsx  # Mobile navigation
│   ├── pages/
│   │   ├── Home.jsx        # Home page
│   │   ├── About.jsx       # About Us page
│   │   ├── Services.jsx    # Services page
│   │   ├── Contact.jsx     # Contact page
│   │   └── NotFound.jsx    # 404 page
│   ├── App.jsx             # Main app component with routing
│   ├── App.css             # Application styles
│   ├── index.css           # Global styles
│   └── main.jsx            # Entry point
├── public/                 # Static assets
├── package.json            # Project dependencies
├── vite.config.js          # Vite configuration
├── tailwind.config.js      # Tailwind CSS configuration
└── README.md               # This file
```

## Getting Started

### Prerequisites

- Node.js 16.0 or higher
- npm 7.0 or higher
- Git

### Installation

1. **Clone the Repository**
   ```bash
   git clone https://github.com/yourusername/abc-company-website.git
   cd abc-company-website/win
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Install React Router**
   ```bash
   npm install react-router-dom
   ```

### Development Server

Run the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build for Production

Build the application for production:

```bash
npm run build
```

This creates an optimized build in the `dist` folder.

### Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

## Pages Description

### Home Page
- Hero section with call-to-action buttons
- Features showcase section
- Services preview
- Call-to-action section

### About Page
- Company story and background
- Mission and vision statements
- Core values section

### Services Page
- Detailed service offerings
- Service features and benefits
- Development process explanation

### Contact Page
- Contact form with validation
- Contact information section
- Business hours
- Multiple contact methods

### 404 Not Found Page
- Friendly error message
- Links to home and contact pages

## Deployment

### Deploy to Vercel

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit: ABC Company website"
   git push origin main
   ```

2. **Deploy to Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Select the `win` folder as the root directory
   - Click "Deploy"

3. **Custom Domain (Optional)**
   - Go to project settings
   - Add your custom domain

## Responsive Breakpoints

The design uses Tailwind CSS responsive utilities:

- **sm**: 640px (Small tablets)
- **md**: 768px (Tablets)
- **lg**: 1024px (Large tablets)
- **xl**: 1280px (Desktop)
- **2xl**: 1536px (Large desktop)

## Git Workflow

### Initial Setup
```bash
git init
git add .
git commit -m "Initial commit: ABC Company website with React and Tailwind CSS"
git branch -M main
git remote add origin https://github.com/yourusername/abc-company-website.git
git push -u origin main
```

### Making Changes
```bash
git checkout -b feature/feature-name
# Make changes
git add .
git commit -m "Descriptive commit message"
git push origin feature/feature-name
```

## Project Checklist

- [x] Responsive design (Mobile-first)
- [x] Home page with hero section
- [x] About Us page
- [x] Services page
- [x] Contact page with form
- [x] 404 Not Found page
- [x] Navigation component
- [x] Footer component
- [x] React Router integration
- [x] Tailwind CSS styling
- [x] Mobile navigation menu
- [x] GitHub repository
- [ ] Deploy to Vercel
- [ ] Custom domain setup
- [ ] SEO optimization

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Optimization

- Lazy loading for images
- Code splitting with React Router
- Optimized CSS with Tailwind purging
- Minification with Vite

## Troubleshooting

### Port already in use
```bash
npm run dev -- --port 5174
```

### Clear cache and reinstall
```bash
rm -rf node_modules
npm install
```

### Vite rebuild issues
```bash
npm run build
npm run preview
```

## Contributing

1. Create a feature branch
2. Make your changes
3. Commit with clear messages
4. Push to GitHub
5. Create a Pull Request

## License

This project is proprietary to ABC Company. All rights reserved.

## Contact

For questions or support, contact:
- **Email**: info@abccompany.com
- **Phone**: +250 XXX XXX XXX
- **Address**: Nyanza District, Southern Province, Rwanda

## Resources

- [React Documentation](https://react.dev)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [React Router Docs](https://reactrouter.com)
- [Vite Documentation](https://vite.dev)

---

**Project Status**: Ready for deployment  
**Last Updated**: February 6, 2026  
**Version**: 1.0.0
