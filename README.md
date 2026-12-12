# Lab 8 – React URL Shortener (CPIT-405)

A React app that shortens long URLs into short, shareable links.

## Features
- **URL shortening** – any http/https URL gets a random 6-character code (`/s/aB3xQ9`).
- **Custom short URLs** – choose your own code (3–30 letters, numbers, `-` or `_`); duplicates are rejected.
- **About Us page** – reached with React Router (`/about`).
- Visiting `/s/<code>` redirects to the original URL.
- Copy / delete links; links are saved in localStorage.

## Concepts used
- `useState` – form inputs, error message, result, list of links.
- Event handling – `onChange`, `onSubmit`, `onClick`.
- React Router – `BrowserRouter`, `Routes`, `Route`, `NavLink`, `Link`, `useParams`.

## Run locally
```bash
npm install
npm run dev
```
