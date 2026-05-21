# Blog Management API

A secure REST API for managing blog posts. Anyone can read posts, but only authenticated users can create, edit, or delete — and only their own posts.

## Tech Stack

- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- bcryptjs

## Getting Started

```bash
git clone https://github.com/ShahZaib03-co/blog-api.git
cd blog-api
npm install
```

Create a `.env` file from `.env.example`:

```
PORT=5003
MONGO_URI=mongodb://localhost:27017/blog-api
JWT_SECRET=somesecretkey
```

```bash
npm run dev
```

## API Endpoints

### Auth

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register a new user |
| POST | /api/auth/login | Login |
| GET | /api/auth/me | Get logged in user (protected) |

### Posts

| Method | Endpoint | Auth Required | Description |
|--------|----------|---------------|-------------|
| GET | /api/posts | No | Get all published posts |
| GET | /api/posts/:id | No | Get a single post |
| GET | /api/posts/my/posts | Yes | Get your own posts |
| POST | /api/posts | Yes | Create a new post |
| PUT | /api/posts/:id | Yes | Update your post |
| DELETE | /api/posts/:id | Yes | Delete your post |

---

### Example: Create a post

**POST /api/posts**

Headers:
```
Authorization: Bearer your_token
```

Body:
```json
{
  "title": "Getting started with Node.js",
  "content": "Node.js is a runtime built on Chrome's V8 engine...",
  "category": "tech"
}
```

Response:
```json
{
  "_id": "...",
  "author": "...",
  "authorName": "Ali Hassan",
  "title": "Getting started with Node.js",
  "content": "Node.js is a runtime...",
  "category": "tech",
  "published": true,
  "createdAt": "..."
}
```

---

### Example: Update a post

**PUT /api/posts/:id**

```json
{
  "title": "Updated title",
  "published": false
}
```

## Notes

- Public users can only read published posts
- Authors can only edit or delete their own posts — 403 is returned otherwise
- `published` field can be used to save drafts (`false`) or publish them (`true`)
- Token expires in 7 days
- Never push your `.env` to GitHub
