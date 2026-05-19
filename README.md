# Backend Projects

A collection of Node.js/Express backend projects built as part of full-stack development practice. All projects follow an MVC architecture and connect to MongoDB Atlas.

## Projects

### 1. `demo/backend` — Auth & Posts API
A basic REST API with user authentication and post management.

- **Auth**: JWT-based login/register with cookie-parser
- **Features**: CRUD for posts, protected routes
- **Port**: 3000

### 2. `note/backend` — Notes API
A simple CRUD backend for managing notes.

- **Features**: Create, read, update, delete notes
- **No auth** (simple standalone service)

### 3. `instapost/Backend` — Image Post API
An Instagram-inspired backend for uploading and managing image posts.

- **Features**: Image upload via ImageKit, post management
- **Storage**: ImageKit CDN
- **CORS** enabled

### 4. `spotify/backend` — Music Streaming API
A Spotify-inspired backend for music and album management with user authentication.

- **Auth**: JWT + bcrypt password hashing
- **Features**: Music upload, album management, streaming
- **Storage**: ImageKit CDN for audio/images
- **Port**: 5000
- **Tests**: Jest + Supertest

## Tech Stack

| Layer | Technology |
|-------|------------|
| Runtime | Node.js |
| Framework | Express.js |
| Database | MongoDB Atlas + Mongoose |
| Auth | JWT (jsonwebtoken) |
| File Storage | ImageKit |
| File Upload | Multer |
| Password Hashing | bcrypt |
| Environment | dotenv |

## Getting Started

Each project is independent. Navigate into the project folder and follow the steps below.

```bash
# Example: spotify backend
cd spotify/backend
npm install
```

Create a `.env` file in the project root (see [Environment Variables](#environment-variables) below), then:

```bash
npm run dev    # development (nodemon)
npm start      # production
npm test       # run tests (spotify only)
```

## Environment Variables

Each project that requires secrets needs a `.env` file. **Never commit `.env` files.**

| Variable | Used In | Description |
|----------|---------|-------------|
| `MONGO_URI` | all projects | MongoDB Atlas connection string |
| `JWT_SECRET` | demo, spotify | Secret key for signing JWTs |
| `IMAGEKIT_PRIVATE_KEY` | instapost, spotify | ImageKit API private key |

Create a `.env` file by copying the example:

```
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_jwt_secret_key
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
```

## Project Structure

Each project follows a consistent MVC layout:

```
<project>/backend/
├── src/
│   ├── controllers/   # Route handler logic
│   ├── db/            # MongoDB connection
│   ├── middleware/    # Auth and other middleware
│   ├── models/        # Mongoose schemas
│   ├── routes/        # Express route definitions
│   └── app.js         # Express app setup
├── server.js          # Entry point
├── package.json
└── .env               # Local secrets (not committed)
```
