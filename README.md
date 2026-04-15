# CareerLens 🚀

CareerLens is a full-stack, AI-powered resume analysis platform designed to help users evaluate and improve their career profiles through intelligent, data-driven insights. 

Users can either upload their resume directly (PDF/DOCX) or manually enter structured information to instantly receive a dynamically calculated Resume Score, matched job roles, experience clustering, and strict skill-gap analyses.

---

## 🛠️ Technology Stack

- **Frontend:** React 18, Vite, React Router DOM, Tailwind CSS (v3), Axios, and `lucide-react` for beautiful iconography. Everything follows a custom glassmorphism, pastel gradient design system.
- **Backend:** Flask, Flask-CORS, SQLAlchemy, PyMySQL for database modeling.
- **Machine Learning & Parsing:** Scikit-Learn (K-Means, Linear Regression, Classifiers), Pandas, NumPy, PyMuPDF, and python-docx.

---

## ⚡ Features

- **Resume Upload & Parsing:** Dynamically extracts features directly from your document.
- **Intelligent Scoring:** A customized NLP heuristic model weights your raw experience against strict job-matching gaps.
- **Skill Gap Analysis:** Scans your raw skills against strict dictionaries for tailored roles (e.g. Software Engineer, Front-End Developer) to give you accurate \% match ratings.
- **Experience Categorization:** Unsupervised clustering maps you into Beginner, Intermediate, or Advanced tiers.
- **Actionable Recommendations:** Delivers course mappings and resume tips.
- **Report Downloads:** Fully integrated `jsPDF` for instant local exporting.

---

## ⚙️ How to Run Locally

You will need two separate terminal windows to run both the API and the user interface simultaneously.

### 1. Backend Setup

Open a terminal and navigate to the `backend` folder:
```bash
cd backend
```

Create and activate a virtual environment:
```bash
# Windows
python -m venv venv
.\venv\Scripts\activate

# Mac/Linux
python3 -m venv venv
source venv/bin/activate
```

Install the dependencies:
```bash
pip install -r requirements.txt
```

Set up your Database Connection:
Ensure you have MySQL running locally. Create a `.env` file inside the `backend/` directory:
```env
DB_USER=root
DB_PASSWORD=your_password_here
DB_HOST=localhost
DB_NAME=careerlens
```

Generate the ML models and run the server:
```bash
python ml/train.py
python app.py
```
*(The backend will start and auto-create the database tables at `http://localhost:5000`)*

### 2. Frontend Setup

Open a new, separate terminal and navigate to the `frontend` folder:
```bash
cd frontend
```

Install the Node modules:
```bash
npm install
```

Start the Vite development server:
```bash
npm run dev
```

Navigate to **`http://localhost:5173`** in your browser!

---

## 🔒 Security
- `.env` files and `venv/` are strictly isolated by `.gitignore` to prevent database secrets and heavy environments from being committed.
