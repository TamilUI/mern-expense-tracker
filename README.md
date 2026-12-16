# MERN Expense Tracker

A full-stack Expense Tracker web application built with **MongoDB, Express.js, React 18, and Node.js**.

## Tech Stack
- **Frontend:** React 18 (Vite), Axios
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose

## Features
- View all recorded expenses
- Real-time total expense calculation
- Add new expenses (`POST /expenses`)
- Delete expenses (`DELETE /expenses/:id`)
- Update existing expenses (`PUT /expenses/:id`)

## How to Run Locally

### 1. Backend Setup
```bash
cd backend
npm install
node app.js
```
*(Ensure MongoDB is running locally on `mongodb://127.0.0.1:27017`)*

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
