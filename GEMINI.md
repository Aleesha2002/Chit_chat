# Chat App - Project Overview

This is a full-stack **MERN-style** (MongoDB, Express, React, Node.js) chat application. The project is structured with a separate `backend` for the API and `frontend` for the client-side application.

## 🏗️ Architecture

### Backend (`/backend`)
- **Runtime:** Node.js with Express.
- **Database:** MongoDB using Mongoose ODM.
- **Authentication:** JWT (JSON Web Tokens) stored in HTTP-only cookies.
- **Key Directories:**
    - `src/controllers`: Handles business logic for routes.
    - `src/lib`: Contains utility functions (e.g., JWT generation) and database connection.
    - `src/models`: Mongoose schemas for data entities.
    - `src/routes`: API endpoint definitions.

### Frontend (`/frontend`)
- **Framework:** React 19.
- **Build Tool:** Vite.
- **Styling:** Vanilla CSS.

---

## 🚀 Building and Running

### Prerequisites
- Node.js (>=20.0.0 recommended).
- A MongoDB instance (local or Atlas).
- A `.env` file in the `backend` directory with the following variables:
  ```env
  PORT=3000
  MONGO_URI=your_mongodb_uri
  JWT_SECRET=your_jwt_secret
  NODE_ENV=development
  ```

### Development
To run both the backend and frontend in development mode:

**Backend:**
```bash
cd backend
npm install
npm run dev
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

### Production Build
To install all dependencies and build the frontend:
```bash
npm run build
```

---

## 🛠️ Development Conventions

- **Module System:** The project uses ES Modules (`import/export`) on both sides.
- **API Response Format:** Backend typically returns JSON with consistent error/success messages.
- **State Management:** Currently using React's native `useState`.
- **Naming Conventions:**
  - Backend controllers use PascalCase for exports (e.g., `Signup`).
  - Frontend components use PascalCase (standard React practice).

---

## 📝 TODOs & Future Improvements
- [ ] Implement actual messaging logic (Socket.io or similar).
- [ ] Complete `login` and `logout` logic in `auth.controller.js`.
- [ ] Add a global state management library if the application grows.
- [ ] Implement message controllers and models.
- [ ] Update frontend UI to a functional chat interface.
