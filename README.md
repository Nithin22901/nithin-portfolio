# Nithin T - Portfolio Website

A modern, responsive portfolio website built with React.js showcasing professional experience, projects, and skills.

## Features

- Fully responsive design
- Smooth scrolling navigation
- Animated gradient backgrounds
- Resume download functionality
- Contact information with social links
- Modern UI with gradient effects

## Setup Instructions

1. Install dependencies:
```bash
npm install
```

2. Add your resume PDF:
   - Place your resume PDF file in the `public` folder
   - Name it `resume.pdf`

3. Start the development server:
```bash
npm start
```

4. Build for production:
```bash
npm run build
```

## Project Structure

```
├── public/
│   ├── index.html
│   └── resume.pdf (add your resume here)
├── src/
│   ├── components/
│   │   ├── Header.js
│   │   ├── Hero.js
│   │   ├── About.js
│   │   ├── Experience.js
│   │   ├── Projects.js
│   │   ├── Skills.js
│   │   ├── Education.js
│   │   ├── Contact.js
│   │   └── Footer.js
│   ├── styles/
│   │   ├── Header.css
│   │   ├── Hero.css
│   │   ├── About.css
│   │   ├── Experience.css
│   │   ├── Projects.css
│   │   ├── Skills.css
│   │   ├── Education.css
│   │   ├── Contact.css
│   │   └── Footer.css
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
└── package.json
```

## Customization

To customize the portfolio with your own information:

1. Update personal information in `src/components/Hero.js`
2. Modify experience details in `src/components/Experience.js`
3. Update projects in `src/components/Projects.js`
4. Adjust skills in `src/components/Skills.js`
5. Change education details in `src/components/Education.js`
6. Update contact information in `src/components/Contact.js`

## Technologies Used

- React.js
- CSS3 with modern animations
- Google Fonts (Poppins)
- Responsive design principles

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available for personal use.
