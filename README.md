# BookNest

A personalized book discovery and reading-tracking platform built with the **MERN stack**.

BookNest lets users discover books, organize their reading, track progress, rate and review books, and get personalized recommendations based on their interests.

## Features

* **Book Discovery & Search** — Explore books with covers, authors, genres, descriptions, ratings, and more.
* **Personalized Recommendations** — Select favourite genres and rate books to receive recommendations tailored to your interests.
* **Reading Shelves** — Organize books into:

  * To Be Read
  * Currently Reading
  * Already Read
* **Reading Progress** — Track your progress while reading.
* **Ratings & Reviews** — Rate books and share your thoughts through reviews.
* **Personalized Profiles** — View reading statistics, favourite genres, recent reviews, and saved books.
* **User Authentication** — Secure registration and login using JWT authentication.
* **Interactive UI** — Scrolling book shelves, interactive book covers, animations, detailed book views, and personalized settings.
* **User-Specific Libraries** — Each user's books, ratings, reviews, and reading progress are stored separately.

## Tech Stack

| Technology | Purpose              |
| ---------- | -------------------- |
| React.js   | Frontend             |
| Node.js    | Backend runtime      |
| Express.js | REST API             |
| MongoDB    | Database             |
| Mongoose   | Database modelling   |
| JWT        | Authentication       |
| bcrypt     | Password hashing     |
| CSS        | Styling & animations |

## Project Structure

```text
BookNest/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── ...
│   └── ...
│
├── backend/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── server.js
│   └── ...
│
└── README.md
```

## Getting Started

### Prerequisites

Make sure you have:

* Node.js
* npm
* MongoDB / MongoDB Atlas

### Clone the Repository

```bash
git clone https://github.com/K-Svk/BookNest.git
cd BookNest
```

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside `backend/`:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=5000
```

Start the backend:

```bash
node server.js
```

The backend runs on:

```text
http://localhost:5000
```

### Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL provided by Vite in your browser.

## Future Improvements

BookNest is still under development. Planned improvements include:

* Improved recommendation algorithms
* More detailed reading statistics
* Enhanced social features
* Better review and notification systems
* Additional personalization options
* UI and performance improvements
* Enable users to read books directly on the webapp

## What I Learned

Building BookNest gave me hands-on experience with:

* Full-stack application development
* React and component-based UI development
* REST API development
* MongoDB database modelling
* JWT authentication and protected routes
* Frontend-backend integration
* User-specific data management
* State management
* Interactive UI development

## Project Status

**Active Development**

BookNest started as a Mini Project, but there are still plenty of things I want to improve, add, and inevitably break before fixing again.

---

**Built with React, Node.js, Express, MongoDB, and a huge love for books.**
