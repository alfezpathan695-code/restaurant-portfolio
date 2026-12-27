# ZestyBites: Restaurant Website

The complete, paginated project report is available in [PROJECT_REPORT.pdf](PROJECT_REPORT.pdf). Its editable HTML source is [PROJECT_REPORT.html](PROJECT_REPORT.html). Complete the student, college and guide details, and review the test-case observations before submitting.

## Project report

**Project type:** Full-stack restaurant portfolio and enquiry website  
**Frontend:** React, Vite, HTML and CSS  
**Backend:** Node.js and Express  
**Storage:** Local JSON files  
**Submitted by:** ____________________  
**Roll number:** ____________________  
**College / course:** ____________________  
**Academic year:** ____________________

## 1. Introduction

ZestyBites is a responsive restaurant website that presents the restaurant's story, menu, chef's special, events, chefs, gallery and contact details. Visitors can request a table and send a message. The project demonstrates a React frontend connected to a Node.js/Express backend using HTTP APIs.

## 2. Objectives

- Create a responsive restaurant interface for desktop and mobile devices.
- Display menu items obtained from the backend API.
- Accept and validate reservation requests and contact messages.
- Save submitted information locally without requiring a database server.
- Organize backend code using the Model-View-Controller (MVC) pattern.

## 3. Technologies and requirements

- Node.js 22.12 or later and npm.
- React for reusable user-interface components.
- Vite for the frontend development server and production build.
- Express for routing and API handling.
- JSON files for simple local persistence.
- An internet connection for the external images and Google Fonts.

## 4. Architecture and folder structure

The React frontend sends requests to the Express API. During development, Vite proxies `/api` requests to the backend. In production, Express serves the built frontend and API on the same port.

```text
frontend/
  src/components/   Header, menu, form and reveal components (view)
  src/App.jsx       Page composition
  src/main.jsx      React entry point
  style.css         Responsive website styling
backend/
  controllers/      Input validation and request handling
  models/           JSON storage logic
  routes/           API routes
  data/menu.js      Menu data
  app.js            Express application
  index.js          Server entry point
  tests/            API tests
```

In this implementation, React components form the **view**, Express controllers process requests, and the submission model manages storage.

## 5. Installation and running

Open a terminal in the project folder:

```powershell
npm install
npm run dev
```

Open the **Local** URL printed by Vite (normally `http://localhost:5173`). The Express API normally runs on port `3001`. Keep the terminal open; press `Ctrl+C` to stop the servers. If either port is unavailable, release it or configure the server and Vite proxy together.

To run a production build:

```powershell
npm run build
npm start
```

Open `http://localhost:3001`. Run `npm test` for the backend API tests.

## 6. API endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/menu` | Return the menu items. |
| POST | `/api/reservations` | Validate and save a table reservation request. |
| POST | `/api/messages` | Validate and save a contact message. |

Reservation requests contain `name`, `email`, `phone`, `date` (`YYYY-MM-DD`), `time` (`HH:MM`) and `guests` (a number from 1 to 20). Contact messages contain `name`, `email` and `message`. Successful submissions return HTTP 201; invalid input returns HTTP 400 with an error message.

## 7. Data storage and limitations

The server creates `backend/data/reservations.json` and `backend/data/messages.json` on the first successful submission. Each entry has a generated ID and creation time. These files are ignored by Git because they contain visitors' personal information; back them up securely if needed.

This is a college demonstration, not a production booking system: a request is **not automatically confirmed**, no email is sent, and there is no admin panel, availability check, authentication or payment processing. JSON storage is intended for a single server process and is not suitable for multiple server instances or high traffic. Use a database, access controls, appropriate privacy protections and deployment security before accepting real customer data.

## 8. Testing

The automated API test checks menu retrieval, valid and invalid submissions, JSON persistence, concurrent reservation writes, malformed JSON and unknown routes. Manual testing can include navigating the responsive layout, using the mobile menu, submitting both forms and checking the saved JSON files.

## 9. Conclusion

The project combines a component-based React interface with an Express MVC-style backend. It demonstrates API integration, server-side validation, local data persistence and responsive web design.
