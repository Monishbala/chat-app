# 💬 Chat App

A real-time chat application built with **React**, **Vite**, and **Firebase**.

---

## 🚀 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, React Router DOM v7 |
| Backend / DB | Firebase Firestore, Firebase Auth |
| Build Tool | Vite |
| Notifications | React Toastify |
| HTTP Client | Axios |

---

## ✨ Features

- **User Authentication** — Sign up, log in, and log out via Firebase Auth
- **Password Reset** — Email-based password recovery
- **Real-time Messaging** — Live chat powered by Firestore `onSnapshot` listeners
- **User Profiles** — Avatar and display name management; redirects new users to profile setup
- **Last Seen** — Tracks and updates each user's last active timestamp
- **Multi-panel Layout** — Left sidebar (contacts), chat box, and right sidebar (user info)
- **Toast Notifications** — User-friendly error and success feedback

---

## 📁 Project Structure

```
src/
├── App.jsx                  # Root router + auth state listener
├── Config/
│   └── firebase.js          # Firebase setup, auth helpers (signup/login/logout/resetPass)
├── Context/
│   └── AppContext.jsx        # Global state (user data, chat data, messages)
├── Pages/
│   ├── Login/               # Login & sign-up page
│   ├── Chat/                # Main chat page
│   └── ProfileUpdate/       # Profile setup/edit page
└── Components/
    ├── LeftSidebar/         # Contacts / chat list
    ├── ChatBox/             # Message thread
    └── RightSidebar/        # Selected user details
```

---

## 🛠️ Getting Started

### Prerequisites
- Node.js (v18+)
- A Firebase project with **Authentication** (Email/Password) and **Firestore** enabled

### Installation

```bash
# Install dependencies
npm install

# Start the dev server
npm run dev
```

The app will be available at `http://localhost:5173`.

### Build for Production

```bash
npm run build
```

---

## 🔥 Firebase Setup

The app uses a Firebase project (`chat-app-gs-11521`). The config is in `src/Config/firebase.js`.

Firestore uses two top-level collections:

| Collection | Purpose |
|---|---|
| `users` | Stores user profile data (uid, username, email, name, avatar, bio, lastSeen) |
| `chats` | Stores each user's chat list (`chatsData` array) |

---

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |
