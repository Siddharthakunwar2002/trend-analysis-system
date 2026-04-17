# trend-analysis-system
It is analysis of google dataset

# 📊 Search Trend Analysis & Prediction System

A full-stack web application that analyzes real-time Google search trends and predicts future trends using Machine Learning.

---

# 🚀 Features

* 📈 Real-time search trend analysis (Google Trends)
* 🔍 Multiple keyword comparison
* 🔮 Trend prediction using Machine Learning
* 📊 Interactive charts (Recharts)
* ⏳ Loading & error handling UI

---

# 🛠️ Tech Stack

## Frontend

* React (Vite)
* Recharts
* Axios
* CSS

## Backend

* Flask (Python)
* Pytrends
* Pandas

## Machine Learning

* Scikit-learn (Linear Regression)

---

# 📁 Project Structure

```
trend-analysis-system/
│
├── backend/
│   ├── app.py
│   ├── routes/
│   ├── services/
│   ├── ml/
│   │   ├── train.py
│   │   ├── predict.py
│   │   └── model.pkl
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│
├── data/
│   └── raw/
│       └── trends.csv
```

---

# ⚙️ Setup Instructions

## 🔹 1. Clone the Repository

```
git clone <your-repo-link>
cd trend-analysis-system
```

---

# 🧠 BACKEND SETUP

## 🔹 2. Navigate to backend

```
cd backend
```

---

## 🔹 3. Create Virtual Environment

```
python -m venv venv
```

---

## 🔹 4. Activate Virtual Environment

### Windows:

```
venv\Scripts\activate
```

### Mac/Linux:

```
source venv/bin/activate
```

---

## 🔹 5. Install Dependencies

```
pip install flask flask-cors pytrends pandas scikit-learn
```

---

## 🔹 6. Train ML Model (IMPORTANT)

```
cd ml
python train.py
cd ..
```

---

## 🔹 7. Run Backend Server

```
python app.py
```

👉 Backend runs on:
http://127.0.0.1:5000

---

# 🌐 FRONTEND SETUP

## 🔹 8. Open new terminal & go to frontend

```
cd frontend
```

---

## 🔹 9. Install Dependencies

```
npm install
```

---

## 🔹 10. Run Frontend

```
npm run dev
```

👉 Frontend runs on:
http://localhost:5173

---

# 📊 How to Use

1. Enter keyword (e.g., `AI`)
2. Click **Search**
3. View:

   * 📈 Trend Graph
   * 🔮 Prediction Graph

👉 You can also enter multiple keywords:
`AI, Python`

---

# 📦 Dataset

* Place your dataset in:

```
data/raw/trends.csv
```

---

# ⚠️ Important Notes

* Make sure backend is running before frontend
* Run `train.py` before using prediction
* Use correct keyword spelling

---

# 🚀 Future Improvements

* Advanced ML models (ARIMA, LSTM)
* Deployment (Render/Vercel)
* User authentication
* More data sources

---

# 👨‍💻 Author

Your Name: Siddhartha Kunwar

---

# ⭐ If you like this project

Give it a star on GitHub ⭐
