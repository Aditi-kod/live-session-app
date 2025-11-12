# Live Session App

This project allows an admin to start a live video session and share a unique session URL with students.  
When the student opens the URL, they can join the same video session with full player controls.

## 🧰 Tech Stack
- Frontend: React (Vite + SWC)
- Backend: Node.js + Express
- Database: MongoDB (Mongoose)

## ⚙️ Features
- Admin can start a new session
- Each session has a unique ID and URL
- Session details saved in MongoDB
- Video player with play/pause, volume, fullscreen
- Student can join via unique URL

## 🚀 How to Run Locally
1. Clone the repo:

   git clone https://github.com/<your-username>/live-session-app.git
   
2. Install dependencies:
cd backend && npm install
cd ../frontend && npm install

3. Start backend:
cd backend
npm run dev

4. Start frontend:
cd frontend
npm run dev

5. Open:

Admin: http://localhost:5173

Student: use the generated session URL.

6. Database Setup
Create a MongoDB cluster on MongoDB Atlas.

Add your connection string in backend/.env:

MONGO_URI=your_mongodb_connection_string
## 👤 Admin Example
Click Start Session → new session saved in DB.

Copy the session URL → share with student.
