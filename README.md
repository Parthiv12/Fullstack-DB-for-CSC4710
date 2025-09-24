# Lab2DB – Flight Database Project

This project is a full-stack application built with:

- **Backend**: Node.js, Express, MySQL  
- **Frontend**: React (with Vite + React Router)  
- **Database**: MySQL (via XAMPP)  

It provides 10 pre-built queries (`/q1` … `/q10`) against a sample airline database and displays results in the React frontend.

---

## 📦 Project Structure

```
lab2db/
├── back/                 # Backend (Express server)
│   ├── server.js
│   └── package.json
├── front/                # Frontend (React + Vite)
│   ├── src/
│   │   ├── pages/        # Q1–Q10 components
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   └── package.json
└── README.md
```

---

## ⚙️ Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended)  
- [npm](https://www.npmjs.com/) (bundled with Node.js)  
- [XAMPP](https://www.apachefriends.org/) or another MySQL server  

---

## 🗄️ Database Setup

1. Start **XAMPP** and enable **Apache** and **MySQL**.  
   - Make sure MySQL is running on port `3306`.  
   - If MySQL crashes, check logs and ensure no other service is using port `3306`.

2. Open **phpMyAdmin** (http://localhost/phpmyadmin).  

3. Create a database named `hw2`.  

4. Import your schema/tables (`Flights`, `Airlines`, `Passengers`, etc.).  

5. Create a MySQL user with access:  

```sql
CREATE USER 'test'@'localhost' IDENTIFIED BY 'test1';
GRANT ALL PRIVILEGES ON hw2.* TO 'test'@'localhost';
FLUSH PRIVILEGES;
```

---

## ▶️ Running the Backend

```bash
cd back
npm install
node server.js
```

Server will run on: **http://localhost:8081**

Test it:  
- Visit [http://localhost:8081/](http://localhost:8081/) → `From backend, app running`  
- Visit [http://localhost:8081/q1](http://localhost:8081/q1) → JSON result from query 1  

---

## 💻 Running the Frontend

```bash
cd front
npm install
npm run dev
```

Vite will start the React app, usually at: **http://localhost:5173**

---

## 🌐 Using the App

- The frontend navigation bar has links **Q1–Q10**.  
- Each page calls its corresponding backend route (`/q1`, `/q2`, … `/q10`) and displays query results.  

---

## ❗ Troubleshooting

- **MySQL shutdown unexpectedly in XAMPP**  
  - Stop MySQL, then check `xampp/mysql/data` for corrupt `ibdata1` or log files.  
  - Ensure no other MySQL/MariaDB service is running.  
  - Free up port `3306` (check with `netstat -ano | findstr 3306` on Windows).  

- **CORS Issues**  
  - Already handled via `app.use(cors())` in backend.  
  - Ensure frontend requests are pointed to `http://localhost:8081`.  

- **React Router “blank page”**  
  - Ensure you imported all Q1–Q10 components correctly in `App.jsx`.  

---

## 📚 Commands 
### Backend
```bash
cd back
npm install
node server.js
```

### Frontend
```bash
cd front
npm install
npm run dev
```
