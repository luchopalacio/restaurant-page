# Nemo Restaurant Page

A dynamic restaurant website built with **Webpack**, **vanilla JavaScript**, **HTML** and **CSS** featuring a modern undersea-themed design.

## Live Demo

[View Live Demo](https://luchopalacio.github.io/restaurant-page/) (hosted in GitHub Pages)

## Overview

This project is part of the ['The Odin Project'](https://www.theodinproject.com) curriculum, specifically from the Restaurant Page [assignment](https://www.theodinproject.com/lessons/node-path-javascript-restaurant-page). It demonstrates fundamental web development concepts including DOM manipulation, modular JavaScript architecture, and responsive design.

## Features

- **Home Page**: Hero section with restaurant introduction and imagery
- **Menu**: Dynamic menu system with categories (appetizers, main courses, drinks, desserts)
- **Contact**: Contact information, business hours, and message form
- **Navigation**: Smooth page transitions with active button states
- **Responsive Design**: Mobile-friendly layout with CSS Grid

## Tech Stack

- **HTML5 & CSS3** - Custom variables and Grid layout
- **JavaScript (ES6+)** - Modular architecture
- **Webpack** - Module bundling and asset processing
- **Babel** - For backward compatibility

## Installation
1) Clone the repository:
```bash
git clone https://github.com/your-username/nemo-restaurant.git
``` 

2) Navigate to the folder:
```bash
cd nemo-restaurant
``` 

3) Install dependencies:
```bash
npm install
``` 

4) Run the development server:
```bash
npm start
``` 

5) Build for production:
```bash
npm run build
``` 
## Current Project Structure

```
restaurant-page/
├── src/
│   ├── images/          # Image assets (WebP)
│   ├── modules/         # Page components (home.js, menu.js, contact.js)
│   ├── styles/          # Modular CSS files (global, home, menu, contact)
│   ├── index.js         # Main entry point & Navigation logic
│   ├── utils.js         # DOM helpers and shared functions
│   └── template.html    # Base HTML template for Webpack
├── webpack.config.cjs   # Bundler configuration
└── package.json         # Dependencies and scripts
```

## Future Enhancements

This project is planned to evolve with:

- **New Features**: Order system, reservation booking, Shopping cart
- **Architectural Changes**: Potential migration to a more declarative pattern or a framework-based approach.
- **UI/UX Enhancements**: Advanced animations, accessibility improvements
- **Refactoring & Optimization**: Performance optimization, code organization, test coverage

## Disclaimer

All images used in this project are either Creative Commons licensed or AI-generated for educational purposes.

## Author 

Luciano Palacio
