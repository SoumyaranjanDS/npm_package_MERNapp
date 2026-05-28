# 🚀 Deployment Checklist & Required Changes

Before you deploy this MERN application to production, you **MUST** update the following configuration variables. 

---

## 🟢 Backend (`server/.env`)
> **Important:** Never commit this file to GitHub!

- [ ] 🔌 **`PORT`**: Update this if your hosting provider (like Render, Heroku) requires a specific port binding.
- [ ] 🗄️ **`MONGO_URI`**: Replace `mongodb://localhost:27017/sample-mern-app` with your production MongoDB Atlas cluster URI.
- [ ] 🔑 **`JWT_SECRET`**: Generate a strong, secure random string to replace the default secret to secure your authentication tokens.

---

## 🔵 Frontend (`client/.env`)
> **Important:** Variables here are baked into your Vite build.

- [ ] 🌐 **`VITE_API_URL`**: Replace `http://localhost:5000/api` with your actual deployed backend URL (e.g., `https://api.yourdomain.com`).

---

## 🛡️ Security Considerations
- Ensure **CORS** in `server/server.js` is configured to *only* allow requests from your production frontend domain to prevent unauthorized access.
- Double-check that your MongoDB network access list only allows IPs from your backend hosting provider.

🎉 **Happy Deploying!**
