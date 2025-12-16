# 📦 SnapStock

SnapStock is a **multi-modal inventory analyzer** built with **React, Vite, Tailwind CSS, and Google Gemini API**.  
Upload an image of your groceries or items, and SnapStock analyzes them using AI to generate a summary and inventory insights.

---

## 🚀 Features

- 📸 Upload images (groceries, items, inventory)
- 🤖 AI-powered analysis using **Gemini API**
- 🎨 Modern UI with **Tailwind CSS**
- ⚡ Fast development with **Vite**
- 🔐 Secure API key handling using `.env`
- 🧩 Modular and scalable project structure

---

## 🏗 Project Structure

```text
snapstock/
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   └── SnapStock.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── vite.config.js
│   ├── package.json
│   └── .gitignore
│
├── server/
│   ├── index.js
│   ├── package.json
│   ├── .env
│   └── .gitignore
│
├── .gitignore
└── README.md
```
# 🧰 Tech Stack

## 🎨 Frontend
- **React (Vite)**
- **Tailwind CSS (v4)**
- **Lucide Icons**

## 🛠️ Backend
- **Node.js**
- **Express**
- **Google Gemini API**

## ⚙️ Tooling
- **Git & GitHub**
- **npm**
- **PostCSS**

---

## 🔐 Environment Variables

Create a `.env` file inside the **server** folder:

```env
GEMINI_API_KEY=your_api_key_here
```
## 🧪 Local Development Setup

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/your-username/snapstock.git
cd snapstock
```
## 2️⃣ Install Frontend Dependencies
```bash
cd client
npm install
npm run dev
```

## 3️⃣ Install Backend Dependencies

Open a new terminal window:
```
cd server
npm install
node index.js
```

# How It Works

- User uploads an image from the frontend

- Image is converted to Base64

- Image + prompt are sent to the backend

- Backend securely calls the Gemini API

- AI analyzes the image and returns a summary

- Frontend displays AI-generated insights

# Future Improvements

- Structured inventory list output

- Voice-based interaction

- Recipe suggestions from inventory

- Mobile camera optimization

- Cloud image storage
