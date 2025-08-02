# React Vite Theme UI

This is a simple Theme UI project built with **React + Vite** using **TypeScript**. It demonstrates:

- Theme switching (light/dark/colorful) with **Redux Toolkit** and localStorage persistence
- Product listing page using a **fake product API**
- Basic routing with `Home`, `About`, and `Contact` pages
- Responsive UI with **Tailwind CSS**
- Centralized navigation in the header

### Installation

- git clone <https://github.com/Ankur17s/MultiTheme.git>
- cd MultiTheme
- npm install
- npm run dev

## Project Structure

- src/
- ├── components/
- │ └── Header // Navigation bar with theme switch
- ├── pages/
- │ ├── Home // Fetches & displays products from fake API
- │ ├── About // Static text
- │ └── Contact // Static text
- ├── redux/
- │ └── themeSlice.ts // Theme toggle state using Redux Toolkit
- ├── hooks/
- │ └── useGetProducts.ts // Custom hook to fetch products
- ├── App.tsx // Routes setup
- ├── main.tsx // Root file with Redux provider
- ├── index.css

## Theme Switching

- Implemented with Redux Toolkit.
- Theme persists across reloads via localStorage.
- Toggle available in the header.
- The entire app supports both light, dark and colorful

## Tech Stack

- React + TypeScript
- Vite
- Redux Toolkit
- React Router DOM
- Tailwind CSS
- LocalStorage (for theme persistence)
