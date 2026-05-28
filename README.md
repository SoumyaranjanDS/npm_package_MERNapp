<div align="center">
  <img src="https://raw.githubusercontent.com/vitejs/vite/main/docs/public/logo.svg" alt="Vite Logo" width="80" height="80" />
  <h1>🚀 create-new-mern</h1>
  <p><strong>A lightning-fast, production-ready CLI scaffolding tool for modern MERN stack applications.</strong></p>

  <a href="https://www.npmjs.com/package/create-new-mern"><img src="https://img.shields.io/npm/v/create-new-mern?color=success&style=flat-square" alt="NPM Version" /></a>
  <a href="https://www.npmjs.com/package/create-new-mern"><img src="https://img.shields.io/npm/dt/create-new-mern?color=blue&style=flat-square" alt="NPM Downloads" /></a>
  <img src="https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square" alt="License" />
</div>

<br />

Say goodbye to manually configuring Webpack, Babel, Express, and MongoDB connections over and over again. **`create-new-mern`** provides a beautifully styled, zero-configuration setup for full-stack developers in seconds.

## ✨ Features

- ⚡️ **Instant Setup:** Generate a full-stack MERN application with a single command.
- 🎨 **Modern Frontend:** React powered by **Vite** for blazing fast HMR, styled with **Tailwind CSS v4**.
- 🛠️ **Robust Backend:** Node.js & Express pre-configured with **Mongoose**, **CORS**, and **Dotenv**.
- 📦 **Auto-Install:** Automatically installs dependencies for both client and server during scaffolding.
- 🔐 **Pre-configured Environments:** Automatically generates `.env` files for seamless local development.

---

## 🚀 Quick Start

You don't need to install or configure anything globally. Just run the `npx` command and follow the interactive prompt:

```bash
npx create-new-mern
```

Alternatively, you can provide the project name directly:

```bash
npx create-new-mern my-awesome-app
```

---

## 🏗️ What's Included?

When you generate a project, the CLI automatically builds the following workspace structure:

```text
my-awesome-app/
├── client/                     # Frontend Workspace
│   ├── .env                    # Contains VITE_API_URL
│   ├── package.json
│   ├── vite.config.js          # Configured with @tailwindcss/vite
│   ├── src/
│   │   ├── index.css           # Tailwind v4 import
│   │   └── App.jsx             # Beautifully styled starting page
│   └── ...
├── server/                     # Backend Workspace
│   ├── .env                    # PORT, MONGO_URI, JWT_SECRET
│   ├── package.json            # ES Modules ("type": "module") & Nodemon
│   ├── server.js               # Express app & Basic routing
│   ├── config/
│   │   └── db.js               # MongoDB connection logic
│   ├── models/
│   ├── routes/
│   └── controllers/
├── CHANGES.md                  # 🚨 Your Deployment Checklist
└── README.md                   # Instructions to run the apps
```

---

## 💻 Development

Once your project is generated, running it is incredibly simple. 

### 1. Start the Backend API
```bash
cd my-awesome-app/server
npm run dev
```
> Your backend will start on `http://localhost:5000`

### 2. Start the Frontend Application
Open a new terminal window:
```bash
cd my-awesome-app/client
npm run dev
```
> Your frontend will start on `http://localhost:5173`

---

## 🌐 Preparing for Production

Before you deploy your application to a hosting provider (like Vercel, Render, or Heroku), make sure to read the generated **`CHANGES.md`** file in the root of your new project. It provides a quick checklist of variables (like `MONGO_URI` and `JWT_SECRET`) that you must update for security and functionality.

---

## 📄 License

This project is licensed under the MIT License - feel free to fork, modify, and use it in your own projects!

<div align="center">
  <b>Built with ❤️ for the DEV community by <a href="https://github.com/SoumyaranjanDS">Soumyaranjan</a>.</b>
</div>
