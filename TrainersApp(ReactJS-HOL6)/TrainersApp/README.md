# TrainersApp

**Cognizant Academy — Trainers Portal**

Created as part of the ReactJS Hands-On Lab (HOL) — React Router.

---

## Exercise Goal

Build a Single Page Application (SPA) using React Router that:

- Displays a **Home** page
- Displays a **Trainers List** with clickable trainer names
- Displays **Trainer Details** when a trainer name is clicked (using URL parameter `id`)

---

## Routes

| URL | Component |
|---|---|
| `/` | Home |
| `/trainers` | TrainersList |
| `/trainers/:id` | TrainerDetails |

---

## Project Structure

```
TrainersApp/
├── public/
│   ├── index.html
│   ├── manifest.json
│   └── robots.txt
├── src/
│   ├── trainer.js          ← Trainer class (TrainerId, Name, Email, Phone, Technology, Skills)
│   ├── TrainersMock.js     ← Mock trainer data array
│   ├── Home.js             ← Home component
│   ├── TrainersList.js     ← List of trainer names as Links
│   ├── TrainerDetails.js   ← Trainer detail view using useParams
│   ├── App.js              ← BrowserRouter, nav, Routes
│   └── index.js
├── package.json            ← includes react-router-dom
├── .gitignore
└── README.md
```

---

## How to Run

### 1. Install Node.js
Download from: https://nodejs.org/en/download/

### 2. Install dependencies
Open a terminal inside the `TrainersApp` folder:
```
npm install
```

### 3. Start the app
```
npm start
```

### 4. Open in browser
```
http://localhost:3000
```

---

## Navigation

- Click **Home** in the nav bar → sees the welcome page
- Click **Trainers List** in the nav bar → sees all trainer names as links
- Click a trainer name → sees full details for that trainer
