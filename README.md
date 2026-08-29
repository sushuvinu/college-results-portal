# 🎓 College Results Portal

A full-stack web application built with **Python, Flask, Flask-SQLAlchemy, SQLite, HTML, CSS, and JavaScript** for managing and viewing college student academic results.

The application provides separate **Student** and **Administrator** portals with authentication, student management, semester-wise results, subject-wise marks, grades, CGPA, and percentage information.

---

## 🚀 Features

### 👨‍🎓 Student Portal

* Secure student login
* Student profile dashboard
* Student ID and course information
* CGPA and percentage display
* Semester-wise academic results
* Subject-wise marks
* Grades and Pass/Fail status
* Student logout
* Session-based authentication

### 👨‍💼 Administrator Portal

* Administrator login
* Admin dashboard
* Total student statistics
* Semester statistics
* Search students by Student ID
* View student details
* View semester results
* Add new students
* Edit student information
* Delete student records
* Manage student academic results
* Automatic student count updates
* Protected administrator access
* Administrator logout

### 🗄️ Data Management

* SQLite database for persistent data storage
* Flask-SQLAlchemy ORM
* Student records remain available after application restart
* Separate Student and Administrator access
* Structured database models for student and result information

---

## 🛠️ Technology Stack

| Technology           | Purpose                             |
| -------------------- | ----------------------------------- |
| **Python**           | Backend programming                 |
| **Flask**            | Web application framework           |
| **Flask-SQLAlchemy** | Database ORM                        |
| **SQLAlchemy**       | Database management                 |
| **SQLite**           | Persistent database                 |
| **HTML5**            | Web page structure                  |
| **CSS3**             | User interface and styling          |
| **JavaScript**       | Frontend interactions               |
| **Git & GitHub**     | Version control and project hosting |

---

## 📁 Project Structure

```text
college-results-portal/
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
└── instance/
    └── college_results.db
```

> `venv/` and other local/environment-specific files are excluded from GitHub using `.gitignore`.

---

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/sushuvinu/college-results-portal.git
```

### 2. Navigate to the Project Folder

```bash
cd college-results-portal
```

### 3. Create a Virtual Environment

```bash
python -m venv venv
```

### 4. Activate the Virtual Environment

**Windows PowerShell:**

```powershell
venv\Scripts\Activate.ps1
```

**Windows Command Prompt:**

```cmd
venv\Scripts\activate
```

### 5. Install Dependencies

```bash
pip install -r requirements.txt
```

### 6. Run the Application

```bash
python app.py
```

The application will run locally at:

```text
http://127.0.0.1:5000
```

Open the address in your web browser.

---

## 🔐 Demo Login Credentials

### Student Login

| Field      | Value     |
| ---------- | --------- |
| Student ID | `STU1001` |
| Password   | `123456`  |

### Second Student Account

| Field      | Value     |
| ---------- | --------- |
| Student ID | `STU1002` |
| Password   | `123456`  |

### Administrator Login

| Field    | Value      |
| -------- | ---------- |
| Username | `admin`    |
| Password | `admin123` |

> **Note:** These are demonstration credentials for the portfolio project. They should be changed or secured appropriately in a production application.

---

## 📊 Application Workflow

```text
                    College Results Portal
                             │
              ┌──────────────┴──────────────┐
              │                             │
        Student Portal                Admin Portal
              │                             │
         Student Login                Admin Login
              │                             │
       Student Dashboard             Admin Dashboard
              │                             │
      ┌───────┴────────┐          ┌─────────┴─────────┐
      │                │          │                   │
   Profile         Results    Manage Students    Manage Results
                       │          │                   │
                Semester-wise    Add/Edit/Delete    Add/Edit/Delete
                Subject-wise       Student Data       Result Data
                Marks & Grades
```

---

## 🎯 Key Functionalities

### Student Result Management

The system allows administrators to manage student academic information including:

* Student ID
* Student name
* Course
* Semester
* Subject
* Marks
* Grade
* Pass/Fail status
* CGPA
* Percentage

### Result Dashboard

Students can view their academic performance through a centralized dashboard containing:

* Overall CGPA
* Percentage
* Number of semesters
* Semester-wise results
* Subject-wise marks
* Grades
* Result status

---

## 💾 Database

The application uses **SQLite** with **Flask-SQLAlchemy** for persistent data storage.

The database stores student and academic result information and allows data to remain available even after restarting the Flask application.

---

## 🔒 Authentication

The application provides separate authentication flows for:

* Students
* Administrators

Protected sessions help prevent unauthorized access to student and administrator sections.

---

## 🧪 Testing

The application was tested locally using the Flask development server.

Testing included:

* Student login
* Administrator login
* Student dashboard
* Semester results
* Subject-wise results
* Adding students
* Editing student information
* Deleting students
* Database persistence
* Logout functionality
* Protected access
* Frontend interactions

---

## 📸 Screenshots

Screenshots of the application can be added here to demonstrate the user interface.

Example:

```text
Student Login
Student Dashboard
Semester Results
Admin Dashboard
Student Management
```

---

## 🌱 Future Enhancements

Possible future improvements include:

* Responsive mobile-first design
* Password hashing and stronger authentication
* Role-based authorization
* Student registration
* PDF result generation
* Result report download
* Email notifications
* Advanced search and filtering
* Data visualization and performance charts
* Cloud database integration
* Online deployment
* Automated testing with Pytest
* CI/CD using GitHub Actions

---

## 💡 Learning Outcomes

Through this project, I gained practical experience in:

* Python backend development
* Flask web application development
* REST-style application logic
* SQL database management
* Flask-SQLAlchemy ORM
* CRUD operations
* User authentication
* Session management
* HTML/CSS frontend development
* JavaScript frontend interactions
* Database persistence
* Git and GitHub
* Debugging and application testing

---

## 👩‍💻 Author

**Sushmitha H S**

M.Com | B.Com

### GitHub

https://github.com/sushuvinu

### Project Repository

https://github.com/sushuvinu/college-results-portal

---

## ⭐ Project

If you find this project useful or interesting, consider giving the repository a ⭐ on GitHub.

---

## 📄 License

This project is created for **educational and portfolio purposes**.
