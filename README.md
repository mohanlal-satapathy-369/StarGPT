# StarGPT 🤖

A full-stack ChatGPT clone built with the MERN stack, powered by Groq's Llama API. Features user authentication, persistent chat history, and per-user thread isolation.

## 🚀 Features

- 🔐 User registration and login with JWT authentication
- 💬 Real-time AI chat powered by Groq (Llama model)
- 🗂️ Per-user thread isolation — each user sees only their own chats
- 📝 Persistent chat history stored in MongoDB
- 🗑️ Delete individual chat threads
- ➕ Create new chat sessions anytime

## 🛠️ Tech Stack

**Frontend:** React, Vite, CSS  
**Backend:** Node.js, Express.js  
**Database:** MongoDB Atlas  
**AI:** Groq API (Llama)  
**Auth:** JWT (JSON Web Tokens)

## ⚙️ Getting Started

### Prerequisites
- Node.js installed
- MongoDB Atlas account
- Groq API key

### Installation

1. **Clone the repo**
```bash
git clone https://github.com/mohanlal-satapathy-369/StarGPT.git
cd StarGPT
```

2. **Setup Backend**
```bash
cd backend
npm install
```

Create a `.env` file in the `backend` folder:
GROQ_API_KEY=your_groq_api_key
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret

Start the backend:
```bash
npm start
```

3. **Setup Frontend**
```bash
cd frontend
npm install
npm run dev
```

4. Open `http://localhost:5173` in your browser

## 📁 Project Structure

StarGPT/
├── backend/
│   ├── middleware/     # JWT auth middleware
│   ├── models/         # MongoDB models (User, Thread)
│   ├── routes/         # API routes (auth, chat, thread)
│   └── server.js
├── frontend/
│   └── src/
│       ├── App.jsx
│       ├── ChatWindow.jsx
│       ├── Sidebar.jsx
│       ├── Login.jsx
│       └── Register.jsx

## 🔗 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login user |
| POST | /api/chat | Send message, get AI reply |
| GET | /api/thread | Get all threads |
| GET | /api/thread/:id | Get thread messages |
| DELETE | /api/thread/:id | Delete a thread |

## 👨‍💻 Developer

Built by **Mohanlal Satapathy** — BTech CSE, Silicon Institute of Technology