# C# + React Full-Stack Todo App

A full-stack, decoupled Todo application built as a personal practice project to demonstrate modern web development patterns.

---

## 🚀 Features

- **Decoupled Architecture**: Completely separated frontend (React) and backend (ASP.NET Core) workflows.
- **Lightweight Backend**: Powered by ASP.NET Core Minimal APIs for ultra-fast performance without boilerplate controllers.
- **Next-Gen Bundling**: Frontend driven by Vite, ensuring blazing-fast Hot Module Replacement (HMR).

---

## 🛠️ Tech Stack

- **Frontend**
  - React (Vite-powered)
  - Fetch API (Native data fetching)
- **Backend**
  - C#
  - ASP.NET Core Minimal API

---

## 📦 Getting Started

### 1. Run the Backend (C#)

Navigate to the API directory and boot up the .NET development server:

```bash
cd TodoApi
dotnet run
```

_The backend API will be live at: [http://localhost:5028](http://localhost:5028)_

### 2. Run the Frontend (React)

Open a new terminal window, navigate to the frontend directory, install dependencies, and start Vite:

```bash
cd todo-frontend
npm install
npm run dev
```

_The web interface will be live at: [http://localhost:5173](http://localhost:5173)_

**💡 Dev Tip**: Make sure to launch the backend server first. The frontend utilizes the Fetch API to make cross-origin requests directly to `http://localhost:5028` for seamless data synchronization.
