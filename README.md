# Real Estate App

This is a demo Real Estate app built with React, Vite, React Router and Tailwind CSS.

Quick start

1. Create the app with Vite (if you didn't already):

```powershell
npm create vite@latest real-estate-app -- --template react
cd real-estate-app
```

2. Install dependencies:

```powershell
npm install
npm install react-router-dom tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

3. Ensure `tailwind.config.cjs` includes your src files and add the Tailwind directives in `src/index.css` (already included in this scaffold).

4. Run the dev server:

```powershell
npm run dev
```

This scaffold includes:
- `src/data/properties.js` — mock property data
- `src/components` — `Navbar`, `Footer`, `PropertyCard`, `SearchBar`
- `src/pages` — `Home`, `Properties`, `PropertyDetails`, `Contact`, `About`

Notes

- Images are loaded from Unsplash (remote URLs). Replace with local assets if you prefer.
- This is a demo; no backend or persistence is included.

Backend

This project now includes a minimal Express backend under `server/` that serves the properties and provides a simple JWT-based login flow.

Quick backend start

1. Open a second terminal and cd into the backend folder:

```powershell
cd C:\Users\sathv\OneDrive\Desktop\real\real-estate-app\server
```

2. Install dependencies and start the server:

```powershell
npm install
npm run dev
```

The API will be available at `http://localhost:4000` and the development Vite server is configured to proxy `/api` to the backend.

API endpoints (examples)

- `GET /api/properties` — list properties (supports `?city=` and `?maxPrice=`)
- `GET /api/properties/:id` — get a single property
- `POST /api/auth/login` — body { username } returns `{ token, user }`
- `GET /api/auth/me` — requires `Authorization: Bearer <token>`
- `POST /api/properties` — create a property (requires Authorization header)

Notes

- The backend stores data in `server/data/*.json` for demonstration only. It's not production-ready.
- JWT secret defaults to `devsecret` unless you set `JWT_SECRET` in a `.env` file inside `server/`.

