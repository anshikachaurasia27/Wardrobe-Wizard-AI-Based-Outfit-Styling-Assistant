<div align="center">



\# ✨ Wardrobe Wizard AI ✨



\### Your AI-powered personal stylist — snap a photo, pick an occasion, get instant styling feedback



\[!\[Python](https://img.shields.io/badge/Python-3.10+-3776AB?style=for-the-badge\&logo=python\&logoColor=white)](https://www.python.org/)

\[!\[Flask](https://img.shields.io/badge/Flask-2.x-000000?style=for-the-badge\&logo=flask\&logoColor=white)](https://flask.palletsprojects.com/)

\[!\[Gemini](https://img.shields.io/badge/Google\_Gemini-Vision\_API-8E75B2?style=for-the-badge\&logo=google\&logoColor=white)](https://ai.google.dev/)

\[!\[JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?style=for-the-badge\&logo=javascript\&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)



!\[Status](https://img.shields.io/badge/status-active-success?style=flat-square)

!\[License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)

!\[Made with love](https://img.shields.io/badge/made%20with-%E2%9D%A4-ff69b4?style=flat-square)



</div>



\---



\## 🌸 Overview



\*\*Wardrobe Wizard AI\*\* analyzes an outfit — via live camera or upload — and tells you how well it suits a chosen occasion, complete with a match score, what's working, what to change, and creative styling tips. Think of it as a personal stylist that lives in your browser.



\---



\## 🎯 Features



| | |

|---|---|

| 📸 \*\*Live camera + upload\*\* | Capture on the spot or upload an existing photo |

| 🎭 \*\*Occasion-aware\*\* | Casual, Formal, Party, Work — pick your context |

| 🤖 \*\*AI vision analysis\*\* | Detects clothing type, color, and style automatically |

| 📊 \*\*Match scoring\*\* | Get a 0–100 occasion-fit score with reasoning |

| 💡 \*\*Styling tips\*\* | Actionable suggestions on what to keep, swap, or add |

| ⚡ \*\*Optimized images\*\* | Auto resize + compression keeps analysis fast |



\---



\## 🏗️ How It Works



flowchart LR

&#x20;   A\[📷 User Upload / Live Camera] --> B\[🖼️ Image Optimizer - Pillow resize and compress]

&#x20;   B --> C\[🧠 Flask Backend Builds structured prompt]

&#x20;   C --> D\[✨ Gemini Vision API gemini-flash-latest]

&#x20;   D --> E\[📋 JSON Response Score Tips Analysis]

&#x20;   E --> F\[🎨 Frontend Display Result Card]



\---



\## 🛠️ Tech Stack



| Layer | Technology |

|:---:|:---:|

| 🎨 Frontend | HTML · CSS · JavaScript |

| ⚙️ Backend | Python · Flask |

| 🤖 AI / Vision | Google Gemini API (gemini-flash-latest) |

| 🖼️ Image Processing | Pillow |

| 📷 Camera Capture | MediaDevices.getUserMedia() |



\---



\## 🚀 Getting Started



\### Prerequisites

\- Python 3.10+

\- A free Google Gemini API key from https://aistudio.google.com/apikey — no credit card needed



\### Installation



git clone https://github.com/anshikachaurasia27/Wardrobe-Wizard-AI-Based-Outfit-Styling-Assistant.git

cd Wardrobe-Wizard-AI-Based-Outfit-Styling-Assistant

python -m venv .venv

.venv\\Scripts\\Activate.ps1

pip install -r requirements.txt



\### Configuration



Copy .env.example to .env and edit it:



GEMINI\_API\_KEY=your\_gemini\_api\_key\_here

FLASK\_ENV=development

PORT=5000



\### Run



python app.py



Open http://127.0.0.1:5000 in your browser 🎉



\---



\## 📁 Project Structure



Wardrobe-Wizard-AI/

├── app.py

├── requirements.txt

├── .env.example

├── static/

│   ├── css/style.css

│   └── js/app.js

└── templates/

&#x20;   └── index.html



\---



\## 🔮 Roadmap



\- \[ ] Persistent wardrobe storage

\- \[ ] Multi-item outfit combination suggestions

\- \[ ] Weather-aware recommendations

\- \[ ] AI-generated visual outfit previews



\---



\## 👩‍💻 Author



\*\*Anshika Chaurasia\*\*

B.Tech CSE, PSIT Kanpur



GitHub: https://github.com/anshikachaurasia27


