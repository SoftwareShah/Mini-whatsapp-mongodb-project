# 💬 Mini WhatsApp — Chat App

A full-stack **CRUD chat application** built with **Node.js, Express, MongoDB & EJS**. Simulates a basic WhatsApp-style messaging interface where users can create, view, edit, and delete chats.

---

## 🚀 Live Demo

> Run locally — see setup instructions below.

---

![alt text](image.png)
![alt text](image-1.png)
![alt text](image-2.png)
## 📸 Preview

![Mini WhatsApp Preview](public/Assets/image.png)

---

## 🛠️ Tech Stack

| Layer      | Technology                        |
|------------|-----------------------------------|
| Backend    | Node.js, Express.js               |
| Database   | MongoDB, Mongoose ODM             |
| Templating | EJS (Embedded JavaScript)         |
| Styling    | Custom CSS                        |
| HTTP Override | method-override (PUT/DELETE)  |

---

## 📁 Folder Structure

```
mini-whatsapp/
├── models/
│   └── chats.js          # Mongoose Chat schema & model
├── public/
│   ├── Assets/
│   │   └── image.png     # Profile image asset
│   ├── style.css         # Main chat list styles
│   ├── new.css           # New chat form styles
│   └── edit.css          # Edit chat form styles
├── views/
│   ├── index.ejs         # All chats listing page
│   ├── new.ejs           # Create new chat form
│   └── edit.ejs          # Edit existing chat form
├── index.js              # Express app & all routes
├── init.js               # DB seeder (sample data)
├── package.json
└── README.md
```

---

## ✨ Features

- 📋 **View all chats** — lists all messages with sender, receiver & timestamp
- ✍️ **Create a chat** — send a new message between two users
- ✏️ **Edit a chat** — update the message content
- 🗑️ **Delete a chat** — remove a chat permanently
- 🕐 **Timestamps** — shows time and date for each message
- 🖼️ **Profile avatars** — image displayed per chat

---

## ⚙️ Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) installed
- [MongoDB](https://www.mongodb.com/try/download/community) running locally

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/mini-whatsapp.git
cd mini-whatsapp

# 2. Install dependencies
npm install

# 3. Seed the database with sample chats (run once)
node init.js

# 4. Start the server
node index.js
```

### Open in Browser

```
http://localhost:3000/chats
```

---

## 🔗 API Routes

| Method | Route              | Description          |
|--------|--------------------|----------------------|
| GET    | `/chats`           | View all chats       |
| GET    | `/chats/new`       | New chat form        |
| POST   | `/chats`           | Create a new chat    |
| GET    | `/chats/:id/edit`  | Edit chat form       |
| PUT    | `/chats/:id`       | Update a chat        |
| DELETE | `/chats/:id`       | Delete a chat        |

---

## 🗄️ Database Schema

```js
{
  from:       String,   // Sender name   (required)
  to:         String,   // Receiver name (required)
  message:    String,   // Chat message  (required)
  created_at: Date,     // Auto timestamp
}
```

---

## 📦 Dependencies

```json
{
  "express":         "^5.2.1",
  "mongoose":        "^9.7.4",
  "ejs":             "^6.0.1",
  "method-override": "^3.0.0"
}
```

---

## 🧠 What I Learned

- Setting up a **REST API** with full CRUD using Express.js
- Connecting and querying **MongoDB** using Mongoose
- Using **EJS** templating to render dynamic HTML
- Handling **PUT & DELETE** requests via `method-override`
- Serving **static assets** with `express.static`
- Structuring a **MVC-style** Node.js project

---

## 🙋‍♂️ Author

**Your Name**  
📧 your.email@example.com  
🔗 [LinkedIn](https://linkedin.com/in/your-profile) | [GitHub](https://github.com/your-username)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
