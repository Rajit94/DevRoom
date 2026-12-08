# DevRoom – Real-Time Collaborative Code Editor

A collaborative real-time code editor that enables multiple users to code together simultaneously.

## ✨ Features

- **Real-time Collaboration**: Multi-user editing with live cursor tracking
- **Multi-language Support**: Syntax highlighting for various programming languages
- **Code Execution**: Run and test code directly in the browser
- **Integrated Chat**: Built-in team communication
- **Drawing Board**: Collaborative whiteboard for brainstorming
- **Room-based Sessions**: Create/join coding rooms with unique IDs
- **User Presence**: See who's online and active
- **Modern UI**: Responsive interface with NextUI and Tailwind CSS

## 🛠️ Tech Stack

**Frontend:** React 18, Vite, Socket.IO Client, Monaco Editor, NextUI, Tailwind CSS, Framer Motion, React Router, Excalidraw

**Backend:** Node.js, Express.js, Socket.IO, Redis, Redis Streams Adapter

## 📋 Prerequisites

Before running this project, make sure you have:

- **Node.js** (v18 or higher) – [Download](https://nodejs.org/)
- **npm** or **yarn**
- **Redis** – [Installation Guide](https://redis.io/docs/getting-started/)
- **Git** – [Download](https://git-scm.com/)

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Rajit94/DevRoom.git
cd DevRoom
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create an environment file:

```bash
cp .env.example .env
```

Configure `backend/.env`:

```env
PORT=3000
REDIS_URL=rediss://default:your_redis_password@your_redis_host:6379
```

Replace the Redis URL with your actual Redis connection URL.

Never commit your `.env` file or expose your Redis credentials.

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create the environment file:

```bash
cp .env.example .env
```

Configure `frontend/.env`:

```env
VITE_BACKEND_URL=http://localhost:3000
```

### 4. Redis Setup

You can use any of the following options:

**Option A: Cloud Redis**

Use [Upstash](https://upstash.com/) to create a Redis database and obtain your connection URL.

**Option B: Docker**

```bash
docker run -d --name redis-server -p 6379:6379 redis
```

**Option C: Local Redis**

Install Redis using the appropriate installation guide for your operating system.

## 🏃‍♂️ Running the Application

### Development Mode

**1. Start the Backend**

```bash
cd backend
npm run dev
```

Backend runs at:

`http://localhost:3000`

**2. Start the Frontend**

Open another terminal:

```bash
cd frontend
npm run dev
```

Frontend runs at:

`http://localhost:5173`

### Production Mode

**Backend**

```bash
cd backend
npm start
```

**Frontend**

```bash
cd frontend
npm run build
npm run preview
```

## 🎯 Usage

1. Open `http://localhost:5173` in your browser.
2. Click on **Create Room** to generate a coding session.
3. Share the room ID with your collaborators.
4. Join an existing room using its room ID.
5. Select your preferred programming language.
6. Start coding collaboratively.
7. Use integrated chat and the drawing board to communicate and brainstorm.

## 🤝 Contributing

Contributions and suggestions are welcome.

1. Fork the repository.
2. Create a feature branch:

   ```bash
   git checkout -b feature/your-feature-name
   ```

3. Make your changes.
4. Commit your changes:

   ```bash
   git commit -m "Add your feature description"
   ```

5. Push your branch:

   ```bash
   git push origin feature/your-feature-name
   ```

6. Open a Pull Request.

## 🌟 Acknowledgments

- [Monaco Editor](https://microsoft.github.io/monaco-editor/) – Code editor component
- [Socket.IO](https://socket.io/) – Real-time communication
- [NextUI](https://nextui.org/) – React UI library
- [Excalidraw](https://excalidraw.com/) – Collaborative drawing tool
- [Redis](https://redis.io/) – In-memory data store

## 👨‍💻 Maintainer

**Rajit Baghel**

- GitHub: [Rajit94](https://github.com/Rajit94)
- Project: [DevRoom](https://github.com/Rajit94/DevRoom)

---

**Happy Coding! 🚀**