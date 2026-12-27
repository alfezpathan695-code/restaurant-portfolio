# ZestyBites

A restaurant website with a React frontend and an Express MVC-style backend. The two applications are separate npm workspaces:

- `frontend/`: React components, styles and Vite.
- `backend/`: Express routes, controllers, model, data and tests.

## Run locally

Install Node.js 22.12 or newer, then run these commands from the project root:

```powershell
npm install
npm run dev
```

Open the **Local** URL printed by Vite. The API normally runs on port 3001. Stop both servers with `Ctrl+C`.

To run the packages separately, use `npm run dev --workspace frontend` and `npm run dev --workspace backend` in separate terminals. The frontend development proxy expects the backend on port 3001.

## Build and test

```powershell
npm test
npm run build
npm start
```

After building, open `http://localhost:3001` to view the production frontend served by Express.

Reservation requests and contact messages are saved in `backend/data/` as JSON and are not committed to Git. A reservation is a request, not an automatic confirmation. This educational project does not send emails or provide an admin panel, authentication, payment or a production database.

The full project report is in [PROJECT_REPORT.pdf](PROJECT_REPORT.pdf), with an editable [HTML version](PROJECT_REPORT.html).

## GitHub Pages preview

In the repository's **Settings → Pages**, set the source to **GitHub Actions**. The Pages workflow builds and publishes the frontend after a push to `main`. It uses the `/restaurant-portfolio/` base path for this repository.

GitHub Pages cannot run the Express backend. The preview displays a build-time copy of the menu and clearly disables the reservation and contact forms. Local and Express-hosted builds still use the API and support both forms. To accept submissions online, deploy the full application to a Node.js host with suitable persistent storage.
