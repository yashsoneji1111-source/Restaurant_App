# Full Stack Restaurant App

A modern full-stack web application for managing a restaurant's menu, processing orders, and authenticating users.

## Features
- **User Authentication:** JSON Web Token (JWT) based authentication with secure registration and login flows.
- **Admin Dashboard:** Admin users have elevated privileges to add, modify, or delete items from the restaurant menu.
- **Menu System:** Publicly accessible digital menu pulling data dynamically from the database.
- **Shopping Cart:** Select food items and configure orders quickly through an intuitive cart UI.
- **Order Management:** Place orders securely. Admin visibility into all orders while users can view their personal history.
- **File Uploads:** Integrated image uploads to showcase mouth-watering pictures for each menu item.

## Tech Stack
- **Frontend Development:** React + Vite, interacting smoothly via REST APIs. 
- **Backend Environment:** Node.js powered by an Express.js server.
- **Database Architecture:** MongoDB (with Mongoose) orchestrating `User`, `Food`, and `Order` models.
- **Security:** Standard user roles managed via `bcryptjs` hashing algorithms alongside JWT middlewares to secure endpoints.

## Getting Started

### Prerequisites
- Node.js installed locally.
- A MongoDB cluster/local URI.

### Backend Setup
1. Navigate into the `backend/` directory.
2. Install necessary dependencies by running `npm install`.
3. Set your environment variables locally in `backend/.env`:
   ```env
   PORT=5000
   MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<database>
   JWT_SECRET=your_jwt_secret_key
   ```
4. Start the backend server by running `npm run dev`.

### Frontend Setup
1. Open another terminal and navigate to the `frontend/` directory.
2. Install dependencies by running `npm install`.
3. Launch the React development frontend via `npm run dev`.

### Default Accounts
An implicit administrative account can be registered by ensuring your email ends with `@restadmin.com`. That account will govern the rights to interact with the backend administrative systems.
