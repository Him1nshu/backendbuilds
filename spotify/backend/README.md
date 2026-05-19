# Spotify Clone - Backend

A REST API backend for a Spotify-like music streaming app built with Node.js, Express, and MongoDB.

## Tech Stack

- Node.js + Express
- MongoDB + Mongoose
- JWT (via cookies) for authentication
- ImageKit for audio file storage
- Multer for file uploads
- bcrypt for password hashing

## Getting Started

### Prerequisites

- Node.js
- MongoDB instance (local or Atlas)
- ImageKit account

### Installation

```bash
cd backend
npm install
```

### Environment Variables

Create a `.env` file in the `backend/` directory with the following:

```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
```

### Running the Server

```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

Server runs on **http://localhost:5000**

---

## API Endpoints

### Auth — `/api/auth`

| Method | Endpoint            | Description         |
|--------|---------------------|---------------------|
| POST   | `/api/auth/register` | Register a new user |
| POST   | `/api/auth/login`    | Login and get token |
| POST   | `/api/auth/logout`   | Logout user         |

### Music — `/api/music`

| Method | Endpoint          | Auth Required | Description              |
|--------|-------------------|---------------|--------------------------|
| GET    | `/api/music/`     | No            | Get all tracks           |
| POST   | `/api/music/add`  | Yes           | Upload a new track       |
| POST   | `/api/music/album`| Yes           | Create a new album       |

> Protected routes require a valid JWT cookie (`token`) set on login.
