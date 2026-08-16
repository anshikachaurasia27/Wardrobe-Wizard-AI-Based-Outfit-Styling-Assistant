# ✨ Wardrobe Wizard AI ✨

### Your AI-powered personal stylist — snap a photo, pick an occasion, get instant styling feedback

[![Python](https://img.shields.io/badge/Python-3.10+-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)
[![Flask](https://img.shields.io/badge/Flask-2.x-000000?style=for-the-badge&logo=flask&logoColor=white)](https://flask.palletsprojects.com/)
[![Gemini](https://img.shields.io/badge/Google_Gemini-Vision_API-8E75B2?style=for-the-badge&logo=google&logoColor=white)](https://ai.google.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

![Status](https://img.shields.io/badge/status-active-success?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)
![Made with love](https://img.shields.io/badge/made%20with-%E2%9D%A4-ff69b4?style=flat-square)

---

## 🌸 Overview

**Wardrobe Wizard AI** analyzes an outfit — via live camera or upload — and tells you how well it suits a chosen occasion, complete with a match score, what's working, what to change, and creative styling tips. Think of it as a personal stylist that lives in your browser.

---

## 🎯 Features

| | |
|---|---|
| 📸 **Live camera + upload** | Capture on the spot or upload an existing photo |
| 🎭 **Occasion-aware** | Casual, Formal, Party, Work — pick your context |
| 🤖 **AI vision analysis** | Detects clothing type, color, and style automatically |
| 📊 **Match scoring** | Get a 0–100 occasion-fit score with reasoning |
| 💡 **Styling tips** | Actionable suggestions on what to keep, swap, or add |
| ⚡ **Optimized images** | Auto resize + compression keeps analysis fast |

---

## 🏗️ How It Works

```mermaid
flowchart LR
    A[📷 User<br/>Upload / Live Camera] --> B[🖼️ Image Optimizer<br/>Pillow resize and compress]
    B --> C[🧠 Flask Backend<br/>Builds structured prompt]
    C --> D[✨ Gemini Vision API<br/>gemini-flash-latest]
    D --> E[📋 JSON Response<br/>Score, Tips, Analysis]
    E --> F[🎨 Frontend Display<br/>Result Card]

    style A fill:#A855F7,stroke:#7C3AED,color:#fff
    style B fill:#EC4899,stroke:#DB2777,color:#fff
    style C fill:#F59E0B,stroke:#D97706,color:#fff
    style D fill:#14B8A6,stroke:#0D9488,color:#fff
    style E fill:#EC4899,stroke:#DB2777,color:#fff
    style F fill:#A855F7,stroke:#7C3AED,color:#fff
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|:---:|:---:|
| 🎨 Frontend | HTML · CSS · JavaScript |
| ⚙️ Backend | Python · Flask |
| 🤖 AI / Vision | Google Gemini API (`gemini-flash-latest`) |
| 🖼️ Image Processing | Pillow |
| 📷 Camera Capture | `MediaDevices.getUserMedia()` |

---

## 🚀 Getting Started

### Prerequisites
- Python 3.10+
- A free [Google Gemini API key](https://aistudio.google.com/apikey) — no credit card needed

### Installation

```bash
git clone https://github.com/anshikachaurasia27/Wardrobe-Wizard-AI-Based-Outfit-Styling-Assistant.git
cd Wardrobe-Wizard-AI-Based-Outfit-Styling-Assistant

python -m venv .venv
.venv\Scripts\Activate.ps1

pip install -r requirements.txt
```

### Configuration

Copy `.env.example` to `.env` and edit it:

```
GEMINI_API_KEY=your_gemini_api_key_here
FLASK_ENV=development
PORT=5000
```

### Run

```bash
python app.py
```

Open **http://127.0.0.1:5000** in your browser 🎉

---

## 📁 Project Structure

```
Wardrobe-Wizard-AI/
├── app.py
├── requirements.txt
├── .env.example
├── static/
│   ├── css/style.css
│   └── js/app.js
└── templates/
    └── index.html
```

---

## 🔮 Roadmap

- [ ] Persistent wardrobe storage
- [ ] Multi-item outfit combination suggestions
- [ ] Weather-aware recommendations
- [ ] AI-generated visual outfit previews

---

## 👩‍💻 Author

**Anshika Chaurasia**
B.Tech CSE, PSIT Kanpur

GitHub: [https://github.com/anshikachaurasia27](https://github.com/anshikachaurasia27)

---

⭐ *If you found this project interesting, consider giving it a star!* ⭐
