# Portfolio Project

## Description
An interactive personal portfolio website built with HTML, CSS, and JavaScript. This project showcases a developer's skills, projects, and includes a pet gallery with contact information.

## Features
- **Interactive Description**: Toggle between different personal descriptions
- **Show/Hide Content**: Dynamic content visibility with toggle buttons
- **Responsive Design**: Mobile-first approach with breakpoints for tablets and desktops
- **Pet Gallery**: Showcase of pets with descriptions and images
- **Contact Form**: Simple contact form for visitor inquiries
- **Navigation**: Easy navigation between portfolio and pets pages

## Project Structure
```
.
├── index.html          # Main portfolio page
├── mascotas.html       # Pet gallery page
├── script.js           # JavaScript interactivity
├── styles.css          # Main stylesheet
├── styles-min.css      # Minified stylesheet (optional)
├── images/             # Directory for pet images
│   ├── Luna_cat.png
│   ├── Loki_dog.png
│   ├── Milo_cat.png
│   ├── Ramon_rabbit.png
│   ├── Pepita_turtle.png
│   └── Spike_hedgehog.png
└── README.md           # This file
```

## Technologies Used
- **HTML5**: Semantic markup for page structure
- **CSS3**: Responsive styling with CSS Grid and Flexbox
- **JavaScript**: DOM manipulation and event handling

## Getting Started

### Prerequisites
- Any modern web browser (Chrome, Firefox, Safari, Edge)
- No additional dependencies or installation required

### Installation
1. Clone or download the project files
2. Ensure all files are in the same directory
3. Make sure the `images/` folder contains all pet images

### Usage
1. Open `index.html` in your web browser
2. Click "Cambiar descripción" to toggle the personal description
3. Click "Mostrar/Ocultar detalles" to reveal hidden content
4. Navigate to "Mascotas" to view the pet gallery
5. Fill out the contact form to send inquiries

## File Details

### [index.html](index.html)
Main portfolio page featuring:
- Personal introduction section
- Featured projects list
- Contact form

### [mascotas.html](mascotas.html)
Pet gallery page displaying:
- Six pet cards with images and descriptions
- Responsive grid layout

### [script.js](script.js)
JavaScript functionality:
- Welcome alert on page load
- Text toggle functionality for personal description
- Show/hide content toggle

### [styles.css](styles.css)
Styling includes:
- CSS variables for colors and typography
- Mobile-first responsive design
- Media queries for tablets (768px) and desktops (1024px)
- Component styling for cards, forms, and navigation

## Responsive Breakpoints
- **Mobile**: Default (small screens)
- **Tablet**: 768px and above
- **Desktop**: 1024px and above

## Color Scheme
- Primary Color: `rgb(88, 135, 236)`
- Secondary Color: `#667eea`
- Text Color: `#333333`
- Background Color: `#f9f9f9`

## Author
Juan Jose Giraldo Muñoz

## License
© 2025 Juan Jose Giraldo Muñoz

## Future Enhancements
- Add form validation and submission functionality
- Implement smooth scroll transitions
- Add dark mode toggle
- Include project filtering options
- Add animations and transitions