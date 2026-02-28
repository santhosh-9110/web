# san | Portfolio & Bookstore Fullstack

This repository contains both the frontend and backend for the portfolio website.

## Project Structure
- `frontend/`: Contains the static HTML, CSS, and JS files.
- `backend/`: Contains the Node.js Express server to handle form submissions, store messages in an SQLite database, and send emails using Nodemailer.

## Features
- **Frontend Form**: Submits messages asynchronously via Fetch API.
- **SQLite Database**: Messages are permanently saved in a local `messages.db` database.
- **Email Notification**: Server sends an email to the site owner upon new message submission.
- **Message API**: A GET endpoint is available at `/messages` to retrieve all saved messages from the database.

## Setup Instructions

### Backend Setup
1. Navigate to the `backend/` directory:
   ```bash
   cd backend
   ```
2. Install the necessary dependencies (includes `sqlite3`, `express`, `nodemailer`):
   ```bash
   npm install
   ```
3. Create a `.env` file in the `backend/` directory (you can copy `.env.example` as a template):
   ```env
   PORT=5000
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_app_password
   ```
   *Note: If you use Gmail, you must generate a [Google App Password](https://support.google.com/accounts/answer/185833) to use as the `EMAIL_PASS` instead of your regular password.*
4. Start the backend server:
   ```bash
   npm start
   ```
   *The server will run on `http://localhost:5000`. Upon its first run, it will automatically generate `messages.db` inside the backend directory to store your SQL data.*

### Frontend Setup
1. Simply open `frontend/index.html` in your web browser. For a better development experience, use an extension like VS Code Live Server.
2. The contact form on the portfolio page will make POST requests to `http://localhost:5000/send-message`. Make sure the backend is running before testing the form!
