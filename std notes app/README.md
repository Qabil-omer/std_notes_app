# Student Notes App

## Project Overview
A simple web app to add and view study notes. Built with HTML, CSS, JavaScript (frontend), PHP (backend), and MySQL (database). The frontend communicates with the backend via a JSON API.

## Setup Instructions

### 1. Database
- Create a MySQL database named `student_notes`.
- Run this SQL to create the `notes` table:

```sql
CREATE TABLE notes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    created_at DATETIME NOT NULL
);
```

### 2. Backend
- Place the `backend` folder in your XAMPP/Laragon `htdocs` or `www` directory.
- Update `db.php` with your MySQL username/password if needed.

### 3. Frontend
- Open `frontend/index.html` in your browser (or serve via localhost for AJAX to work).

## Usage
- Add a note using the form.
- Notes will appear below, fetched from the backend API.

## API Endpoints
- `GET backend/get_notes.php` — returns all notes as JSON
- `POST backend/add_note.php` — adds a note (expects JSON: `{title, content}`)

---

You can extend this app with categories, search, or edit/delete features for a stronger project.
