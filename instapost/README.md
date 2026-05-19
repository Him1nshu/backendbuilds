# InstaPost

A full-stack Instagram-like photo sharing app. Users can create posts with an image and caption, and browse all posts in a feed.

## Tech Stack

**Frontend** — React 19, React Router, Axios, Vite  
**Backend** — Node.js, Express 5, MongoDB (Mongoose), Multer, ImageKit

## Project Structure

```
instapost/
├── Backend/          # Express API server
│   └── src/
│       ├── app.js            # Express app & routes
│       ├── db/db.js          # MongoDB connection
│       ├── models/           # Mongoose schemas
│       └── services/         # ImageKit upload service
├── Frontend/         # React + Vite app
│   └── src/
│       ├── App.jsx           # Routing setup
│       └── pages/
│           ├── Create.jsx    # Post creation form
│           └── Feed.jsx      # Posts feed grid
```

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB Atlas account (or local MongoDB)
- [ImageKit](https://imagekit.io) account for image storage

### Backend

```bash
cd Backend
npm install
```

Create a `.env` file in `Backend/`:

```env
MONGO_URI=your_mongodb_connection_string
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key
IMAGEKIT_URL_ENDPOINT=your_imagekit_url_endpoint
```

```bash
node server.js
```

The API runs on `http://localhost:3000` by default.

### Frontend

```bash
cd Frontend
npm install
npm run dev
```

The app runs on `http://localhost:5173` by default.

## API Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| `POST` | `/create-post` | Upload image + caption, saves post |
| `GET` | `/posts` | Fetch all posts |
