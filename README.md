# Property Website

A responsive property website built with React, designed to showcase a short-term accommodation property through an interactive and visually focused browsing experience.

**[Live Demo](https://possumpines.com.au)**

## Overview

This project is a property showcase website inspired by modern short-term accommodation platforms. It provides visitors with an intuitive way to explore a property, browse photographs, view room information and discover the surrounding area.

The focus of the project is on building a polished frontend experience, reusable React components, responsive layouts and accessible user interactions.

## Features

- **Landing Page** – Property introduction, prominent imagery and key information.
- **Image Galleries** – Interactive property photography with fullscreen image viewing.
- **Collage Gallery** – Layered image presentation with interactive image selection.
- **Rooms Page** – Dedicated room information, property features and accommodation details.
- **Area Information** – Information and imagery showcasing the surrounding area.
- **Weather Forecast** – Current weather conditions and daily forecasts using the Open-Meteo API.
- **Responsive Design** – Layouts designed to work across desktop and mobile screen sizes.
- **Interactive UI** – Animated transitions, navigation and image interactions.

## Technology Stack

| Technology | Purpose |
|---|---|
| React | Component-based frontend |
| JavaScript | Application logic |
| Vite | Development server and production build |
| Tailwind CSS | Utility-first styling |
| React Router | Client-side navigation |
| Framer Motion | Animations and transitions |
| Lucide React | Icons |
| Vitest | Component testing |
| React Testing Library | Component rendering and interaction testing |

## Project Structure

```text
Airbnb-Website/
├── public/
│   └── assets/
│       ├── images/
│       └── ...
├── src/
│   ├── components/
│   │   ├── general/
│   │   ├── pages/
│   │   └── single-usage/
│   ├── tests/
│   ├── App.jsx
│   └── ...
├── index.html
├── package.json
├── vite.config.mjs
└── README.md
```

## External Services

### Open-Meteo

Weather information is retrieved from the [Open-Meteo API](https://open-meteo.com/).

The application uses forecast data to display current conditions and upcoming daily weather for the property's location.

## Deployment

The application is deployed using [Vercel](https://vercel.com/).

The Vite production build is generated using `npm run build`, with Vercel configured to support client-side routing.

## Project Status

The current repository contains the frontend implementation of the property website.

Backend services and integrated booking management are outside the scope of the current implementation.

## Acknowledgements

- [React](https://react.dev/)
- [Vite](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Open-Meteo](https://open-meteo.com/)
- [Lucide](https://lucide.dev/)

---

This project is not affiliated with Airbnb, Inc. The name is used solely to describe the style of accommodation website being developed.