# College Results Portal

A full-stack web application for managing and viewing college student academic results. The system provides separate Student and Administrator portals with authentication, student management, semester-wise results, and subject-wise academic performance.

## Features

### Student Portal

- Student login
- Student profile dashboard
- CGPA and percentage display
- Semester-wise results
- Subject-wise marks and grades
- Pass/Fail status
- Student logout
- Protected student session

### Admin Portal

- Administrator login
- Admin dashboard
- Total student and semester statistics
- Search students by Student ID
- View student details and results
- Add new students
- Edit student information
- Delete student records
- Automatic student count updates
- Protected admin access
- Admin logout

### Data Management

- SQLite database for persistent student data
- Flask-SQLAlchemy ORM
- Student records remain available after application restart
- Separate student and administrator access

## Technology Stack

- Python
- Flask
- Flask-SQLAlchemy
- SQLAlchemy
- SQLite
- HTML5
- CSS3
- JavaScript

## Project Structure

```text
college-result-app/
│
├── app.py
├── README.md
├── requirements.txt
├── .gitignore
│
├── templates/
│   └── index.html
│
├── static/
│   ├── script.js
│   └── style.css
│
├── instance/
│   └── college_results.db
│
└── venv/