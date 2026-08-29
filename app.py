from flask import Flask, render_template, request, jsonify
from flask_sqlalchemy import SQLAlchemy

app = Flask(__name__)

# ==========================================
# CONFIGURATION
# ==========================================

app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///college_results.db"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

db = SQLAlchemy(app)


# ==========================================
# STUDENT MODEL
# ==========================================

class Student(db.Model):

    id = db.Column(
        db.Integer,
        primary_key=True
    )

    student_id = db.Column(
        db.String(20),
        unique=True,
        nullable=False
    )

    name = db.Column(
        db.String(100),
        nullable=False
    )

    course = db.Column(
        db.String(100),
        nullable=False
    )

    password = db.Column(
        db.String(100),
        nullable=False
    )

    cgpa = db.Column(
        db.String(10)
    )

    percentage = db.Column(
        db.String(10)
    )


# ==========================================
# RESULT MODEL
# ==========================================

class Result(db.Model):

    id = db.Column(
        db.Integer,
        primary_key=True
    )

    student_id = db.Column(
        db.String(20),
        nullable=False
    )

    semester = db.Column(
        db.Integer,
        nullable=False
    )

    subject = db.Column(
        db.String(100),
        nullable=False
    )

    max_marks = db.Column(
        db.Integer,
        nullable=False
    )

    marks = db.Column(
        db.Integer,
        nullable=False
    )

    grade = db.Column(
        db.String(10),
        nullable=False
    )

    status = db.Column(
        db.String(20),
        nullable=False
    )


# ==========================================
# CREATE DATABASE + DEMO STUDENTS
# ==========================================

with app.app_context():

    db.create_all()

    # Student 1
    if not Student.query.filter_by(
        student_id="STU1001"
    ).first():

        db.session.add(
            Student(
                student_id="STU1001",
                name="Sushmitha H S",
                course="B.Com",
                password="123456",
                cgpa="8.32",
                percentage="79.5"
            )
        )

    # Student 2
    if not Student.query.filter_by(
        student_id="STU1002"
    ).first():

        db.session.add(
            Student(
                student_id="STU1002",
                name="Rahul Kumar",
                course="B.Com",
                password="123456",
                cgpa="8.10",
                percentage="77.5"
            )
        )

    db.session.commit()


# ==========================================
# INITIAL RESULTS
# ==========================================

with app.app_context():

    # ======================================
    # STUDENT 1 RESULTS
    # ======================================

    if not Result.query.filter_by(
        student_id="STU1001"
    ).first():

        results = {

            1: [
                ("Financial Accounting", 100, 82, "A", "Pass"),
                ("Business Economics", 100, 78, "B+", "Pass"),
                ("Business Management", 100, 85, "A", "Pass"),
                ("English", 100, 80, "A", "Pass"),
                ("Computer Applications", 100, 84, "A", "Pass")
            ],

            2: [
                ("Corporate Accounting", 100, 84, "A", "Pass"),
                ("Business Statistics", 100, 79, "B+", "Pass"),
                ("Marketing Management", 100, 82, "A", "Pass"),
                ("English", 100, 80, "A", "Pass"),
                ("Computer Applications", 100, 81, "A", "Pass")
            ],

            3: [
                ("Cost Accounting", 100, 83, "A", "Pass"),
                ("Income Tax", 100, 80, "A", "Pass"),
                ("Business Law", 100, 78, "B+", "Pass"),
                ("Banking", 100, 82, "A", "Pass"),
                ("Human Resource Management", 100, 85, "A", "Pass")
            ],

            4: [
                ("Advanced Accounting", 100, 86, "A", "Pass"),
                ("Financial Management", 100, 81, "A", "Pass"),
                ("Auditing", 100, 79, "B+", "Pass"),
                ("Business Environment", 100, 84, "A", "Pass"),
                ("Entrepreneurship", 100, 82, "A", "Pass")
            ],

            5: [
                ("Advanced Corporate Accounting", 100, 85, "A", "Pass"),
                ("Income Tax", 100, 82, "A", "Pass"),
                ("Management Accounting", 100, 84, "A", "Pass"),
                ("Investment Management", 100, 80, "A", "Pass"),
                ("Business Research", 100, 83, "A", "Pass")
            ],

            6: [
                ("Project Work", 100, 88, "A+", "Pass"),
                ("Strategic Management", 100, 84, "A", "Pass"),
                ("International Business", 100, 82, "A", "Pass"),
                ("Financial Services", 100, 81, "A", "Pass"),
                ("Business Analytics", 100, 85, "A", "Pass")
            ]
        }

        for semester, subjects in results.items():

            for subject, max_marks, marks, grade, status in subjects:

                db.session.add(
                    Result(
                        student_id="STU1001",
                        semester=semester,
                        subject=subject,
                        max_marks=max_marks,
                        marks=marks,
                        grade=grade,
                        status=status
                    )
                )

        db.session.commit()


    # ======================================
    # STUDENT 2 RESULTS
    # ======================================

    if not Result.query.filter_by(
        student_id="STU1002"
    ).first():

        results = {

            1: [
                ("Financial Accounting", 100, 80, "A", "Pass"),
                ("Business Economics", 100, 75, "B+", "Pass"),
                ("Business Management", 100, 82, "A", "Pass"),
                ("English", 100, 76, "B+", "Pass"),
                ("Computer Applications", 100, 79, "B+", "Pass")
            ],

            2: [
                ("Corporate Accounting", 100, 81, "A", "Pass"),
                ("Business Statistics", 100, 74, "B+", "Pass"),
                ("Marketing Management", 100, 78, "B+", "Pass"),
                ("English", 100, 77, "B+", "Pass"),
                ("Computer Applications", 100, 80, "A", "Pass")
            ],

            3: [
                ("Cost Accounting", 100, 79, "B+", "Pass"),
                ("Income Tax", 100, 76, "B+", "Pass"),
                ("Business Law", 100, 73, "B+", "Pass"),
                ("Banking", 100, 80, "A", "Pass"),
                ("Human Resource Management", 100, 81, "A", "Pass")
            ],

            4: [
                ("Advanced Accounting", 100, 82, "A", "Pass"),
                ("Financial Management", 100, 78, "B+", "Pass"),
                ("Auditing", 100, 75, "B+", "Pass"),
                ("Business Environment", 100, 80, "A", "Pass"),
                ("Entrepreneurship", 100, 77, "B+", "Pass")
            ],

            5: [
                ("Advanced Corporate Accounting", 100, 80, "A", "Pass"),
                ("Income Tax", 100, 78, "B+", "Pass"),
                ("Management Accounting", 100, 81, "A", "Pass"),
                ("Investment Management", 100, 76, "B+", "Pass"),
                ("Business Research", 100, 79, "B+", "Pass")
            ],

            6: [
                ("Project Work", 100, 84, "A", "Pass"),
                ("Strategic Management", 100, 80, "A", "Pass"),
                ("International Business", 100, 78, "B+", "Pass"),
                ("Financial Services", 100, 79, "B+", "Pass"),
                ("Business Analytics", 100, 82, "A", "Pass")
            ]
        }

        for semester, subjects in results.items():

            for subject, max_marks, marks, grade, status in subjects:

                db.session.add(
                    Result(
                        student_id="STU1002",
                        semester=semester,
                        subject=subject,
                        max_marks=max_marks,
                        marks=marks,
                        grade=grade,
                        status=status
                    )
                )

        db.session.commit()


# ==========================================
# HOME PAGE
# ==========================================

@app.route("/")
def home():

    return render_template("index.html")


# ==========================================
# GET ALL STUDENTS
# ==========================================

@app.route("/api/students", methods=["GET"])
def get_students():

    students = Student.query.all()

    return jsonify([

        {
            "student_id": student.student_id,
            "name": student.name,
            "course": student.course,
            "password": student.password,
            "cgpa": student.cgpa,
            "percentage": student.percentage
        }

        for student in students

    ])


# ==========================================
# ADD STUDENT
# ==========================================

@app.route("/api/students", methods=["POST"])
def add_student():

    data = request.get_json()

    if not data:

        return jsonify({
            "error": "No student data received."
        }), 400

    student_id = str(
        data.get("student_id", "")
    ).strip().upper()

    name = str(
        data.get("name", "")
    ).strip()

    course = str(
        data.get("course", "")
    ).strip()

    cgpa = str(
        data.get("cgpa", "")
    ).strip()

    percentage = str(
        data.get("percentage", "")
    ).strip()

    password = str(
        data.get("password", "123456")
    ).strip()

    # Required fields
    if not student_id or not name or not course:

        return jsonify({
            "error":
                "Student ID, name and course are required."
        }), 400

    # Student ID
    if len(student_id) > 20:

        return jsonify({
            "error":
                "Student ID must not exceed 20 characters."
        }), 400

    # Name
    if len(name) < 2:

        return jsonify({
            "error":
                "Student name must contain at least 2 characters."
        }), 400

    # Course
    if len(course) < 2:

        return jsonify({
            "error":
                "Course name is invalid."
        }), 400

    # CGPA
    if cgpa:

        try:

            cgpa_value = float(cgpa)

        except ValueError:

            return jsonify({
                "error":
                    "CGPA must be a valid number."
            }), 400

        if cgpa_value < 0 or cgpa_value > 10:

            return jsonify({
                "error":
                    "CGPA must be between 0 and 10."
            }), 400

    # Percentage
    if percentage:

        try:

            percentage_value = float(percentage)

        except ValueError:

            return jsonify({
                "error":
                    "Percentage must be a valid number."
            }), 400

        if percentage_value < 0 or percentage_value > 100:

            return jsonify({
                "error":
                    "Percentage must be between 0 and 100."
            }), 400

    # Duplicate ID
    if Student.query.filter_by(
        student_id=student_id
    ).first():

        return jsonify({
            "error":
                "Student ID already exists."
        }), 409

    # Create student
    student = Student(
        student_id=student_id,
        name=name,
        course=course,
        password=password or "123456",
        cgpa=cgpa,
        percentage=percentage
    )

    db.session.add(student)
    db.session.commit()

    return jsonify({

        "message":
            "Student added successfully.",

        "student": {

            "student_id":
                student.student_id,

            "name":
                student.name,

            "course":
                student.course,

            "cgpa":
                student.cgpa,

            "percentage":
                student.percentage

        }

    }), 201


# ==========================================
# EDIT STUDENT
# ==========================================

@app.route("/api/students/<student_id>", methods=["PUT"])
def edit_student(student_id):

    student_id = student_id.strip().upper()

    student = Student.query.filter_by(
        student_id=student_id
    ).first()

    if not student:

        return jsonify({
            "error":
                "Student not found."
        }), 404

    data = request.get_json()

    if not data:

        return jsonify({
            "error":
                "No student data received."
        }), 400

    # Name
    if "name" in data:

        name = str(
            data["name"]
        ).strip()

        if len(name) < 2:

            return jsonify({
                "error":
                    "Student name must contain at least 2 characters."
            }), 400

        student.name = name

    # Course
    if "course" in data:

        course = str(
            data["course"]
        ).strip()

        if len(course) < 2:

            return jsonify({
                "error":
                    "Course name is invalid."
            }), 400

        student.course = course

    # CGPA
    if "cgpa" in data:

        cgpa = str(
            data["cgpa"]
        ).strip()

        if cgpa:

            try:

                cgpa_value = float(cgpa)

            except ValueError:

                return jsonify({
                    "error":
                        "CGPA must be a valid number."
                }), 400

            if cgpa_value < 0 or cgpa_value > 10:

                return jsonify({
                    "error":
                        "CGPA must be between 0 and 10."
                }), 400

        student.cgpa = cgpa

    # Percentage
    if "percentage" in data:

        percentage = str(
            data["percentage"]
        ).strip()

        if percentage:

            try:

                percentage_value = float(percentage)

            except ValueError:

                return jsonify({
                    "error":
                        "Percentage must be a valid number."
                }), 400

            if percentage_value < 0 or percentage_value > 100:

                return jsonify({
                    "error":
                        "Percentage must be between 0 and 100."
                }), 400

        student.percentage = percentage

    # Password
    if "password" in data:

        password = str(
            data["password"]
        ).strip()

        if len(password) < 4:

            return jsonify({
                "error":
                    "Password must contain at least 4 characters."
            }), 400

        student.password = password

    db.session.commit()

    return jsonify({
        "message":
            "Student updated successfully."
    })


# ==========================================
# DELETE STUDENT
# ==========================================

@app.route("/api/students/<student_id>", methods=["DELETE"])
def delete_student(student_id):

    student_id = student_id.strip().upper()

    student = Student.query.filter_by(
        student_id=student_id
    ).first()

    if not student:

        return jsonify({
            "error":
                "Student not found."
        }), 404

    # Delete student's results first
    Result.query.filter_by(
        student_id=student_id
    ).delete()

    db.session.delete(student)
    db.session.commit()

    return jsonify({

        "message":
            f"Student {student_id} deleted successfully."

    })


# ==========================================
# GET STUDENT RESULTS
# ==========================================

@app.route(
    "/api/students/<student_id>/results",
    methods=["GET"]
)
def get_student_results(student_id):

    student_id = student_id.strip().upper()

    student = Student.query.filter_by(
        student_id=student_id
    ).first()

    if not student:

        return jsonify({
            "error":
                "Student not found."
        }), 404

    semester = request.args.get(
        "semester",
        type=int
    )

    # Semester validation
    if semester is not None:

        if semester < 1 or semester > 6:

            return jsonify({
                "error":
                    "Semester must be between 1 and 6."
            }), 400

    query = Result.query.filter_by(
        student_id=student_id
    )

    if semester is not None:

        query = query.filter_by(
            semester=semester
        )

    results = query.order_by(
        Result.semester,
        Result.id
    ).all()

    return jsonify({

        "student": {

            "student_id":
                student.student_id,

            "name":
                student.name,

            "course":
                student.course,

            "cgpa":
                student.cgpa,

            "percentage":
                student.percentage

        },

        "results": [

            {

                "id":
                    result.id,

                "student_id":
                    result.student_id,

                "semester":
                    result.semester,

                "subject":
                    result.subject,

                "max_marks":
                    result.max_marks,

                "marks":
                    result.marks,

                "grade":
                    result.grade,

                "status":
                    result.status

            }

            for result in results

        ]

    })


# ==========================================
# ADD RESULT
# ==========================================

@app.route(
    "/api/students/<student_id>/results",
    methods=["POST"]
)
def add_result(student_id):

    student_id = student_id.strip().upper()

    student = Student.query.filter_by(
        student_id=student_id
    ).first()

    if not student:

        return jsonify({
            "error":
                "Student not found."
        }), 404

    data = request.get_json()

    if not data:

        return jsonify({
            "error":
                "No result data received."
        }), 400

    # ======================================
    # SEMESTER
    # ======================================

    semester_value = data.get("semester")

    try:

        if semester_value is None or str(
            semester_value
        ).strip() == "":

            raise ValueError

        semester = int(semester_value)

    except (
        TypeError,
        ValueError
    ):

        return jsonify({
            "error":
                "Semester must be a number."
        }), 400

    if semester < 1 or semester > 6:

        return jsonify({
            "error":
                "Semester must be between 1 and 6."
        }), 400

    # ======================================
    # SUBJECT
    # ======================================

    subject = str(
        data.get("subject", "")
    ).strip()

    if not subject:

        return jsonify({
            "error":
                "Subject is required."
        }), 400

    if len(subject) < 2:

        return jsonify({
            "error":
                "Subject name is too short."
        }), 400

    # ======================================
    # MAX MARKS
    # ======================================

    max_marks_value = data.get(
        "max_marks",
        100
    )

    try:

        if str(max_marks_value).strip() == "":

            raise ValueError

        max_marks = int(max_marks_value)

    except (
        TypeError,
        ValueError
    ):

        return jsonify({
            "error":
                "Maximum marks must be a number."
        }), 400

    if max_marks <= 0:

        return jsonify({
            "error":
                "Maximum marks must be greater than 0."
        }), 400

    # ======================================
    # MARKS
    # ======================================

    marks_value = data.get("marks")

    try:

        if marks_value is None or str(
            marks_value
        ).strip() == "":

            raise ValueError

        marks = int(marks_value)

    except (
        TypeError,
        ValueError
    ):

        return jsonify({
            "error":
                "Marks must be a number."
        }), 400

    if marks < 0:

        return jsonify({
            "error":
                "Marks cannot be negative."
        }), 400

    if marks > max_marks:

        return jsonify({
            "error":
                "Marks cannot be greater than maximum marks."
        }), 400

    # ======================================
    # GRADE
    # ======================================

    grade = str(
        data.get("grade", "")
    ).strip()

    if not grade:

        return jsonify({
            "error":
                "Grade is required."
        }), 400

    # ======================================
    # STATUS
    # ======================================

    status = str(
        data.get(
            "status",
            "Pass"
        )
    ).strip()

    if status not in [
        "Pass",
        "Fail"
    ]:

        return jsonify({
            "error":
                "Status must be Pass or Fail."
        }), 400

    # ======================================
    # CREATE RESULT
    # ======================================

    result = Result(

        student_id=student_id,

        semester=semester,

        subject=subject,

        max_marks=max_marks,

        marks=marks,

        grade=grade,

        status=status

    )

    db.session.add(result)
    db.session.commit()

    return jsonify({

        "message":
            "Result added successfully.",

        "result": {

            "id":
                result.id,

            "student_id":
                result.student_id,

            "semester":
                result.semester,

            "subject":
                result.subject,

            "max_marks":
                result.max_marks,

            "marks":
                result.marks,

            "grade":
                result.grade,

            "status":
                result.status

        }

    }), 201


# ==========================================
# EDIT RESULT
# ==========================================

@app.route(
    "/api/results/<int:result_id>",
    methods=["PUT"]
)
def edit_result(result_id):

    result = Result.query.get(result_id)

    if not result:

        return jsonify({
            "error":
                "Result not found."
        }), 404

    data = request.get_json()

    if not data:

        return jsonify({
            "error":
                "No result data received."
        }), 400

    # ======================================
    # SEMESTER
    # ======================================

    if "semester" in data:

        try:

            semester = int(
                data["semester"]
            )

        except (
            TypeError,
            ValueError
        ):

            return jsonify({
                "error":
                    "Semester must be a number."
            }), 400

        if semester < 1 or semester > 6:

            return jsonify({
                "error":
                    "Semester must be between 1 and 6."
            }), 400

        result.semester = semester

    # ======================================
    # SUBJECT
    # ======================================

    if "subject" in data:

        subject = str(
            data["subject"]
        ).strip()

        if len(subject) < 2:

            return jsonify({
                "error":
                    "Subject name is invalid."
            }), 400

        result.subject = subject

    # ======================================
    # MAX MARKS
    # ======================================

    if "max_marks" in data:

        try:

            max_marks = int(
                data["max_marks"]
            )

        except (
            TypeError,
            ValueError
        ):

            return jsonify({
                "error":
                    "Maximum marks must be a number."
            }), 400

        if max_marks <= 0:

            return jsonify({
                "error":
                    "Maximum marks must be greater than 0."
            }), 400

        result.max_marks = max_marks

    # ======================================
    # MARKS
    # ======================================

    if "marks" in data:

        try:

            marks = int(
                data["marks"]
            )

        except (
            TypeError,
            ValueError
        ):

            return jsonify({
                "error":
                    "Marks must be a number."
            }), 400

        if marks < 0:

            return jsonify({
                "error":
                    "Marks cannot be negative."
            }), 400

        if marks > result.max_marks:

            return jsonify({
                "error":
                    "Marks cannot be greater than maximum marks."
            }), 400

        result.marks = marks

    # Final marks check
    if result.marks > result.max_marks:

        return jsonify({
            "error":
                "Marks cannot be greater than maximum marks."
        }), 400

    # ======================================
    # GRADE
    # ======================================

    if "grade" in data:

        grade = str(
            data["grade"]
        ).strip()

        if not grade:

            return jsonify({
                "error":
                    "Grade is required."
            }), 400

        result.grade = grade

    # ======================================
    # STATUS
    # ======================================

    if "status" in data:

        status = str(
            data["status"]
        ).strip()

        if status not in [
            "Pass",
            "Fail"
        ]:

            return jsonify({
                "error":
                    "Status must be Pass or Fail."
            }), 400

        result.status = status

    db.session.commit()

    return jsonify({

        "message":
            "Result updated successfully."

    })


# ==========================================
# DELETE RESULT
# ==========================================

@app.route(
    "/api/results/<int:result_id>",
    methods=["DELETE"]
)
def delete_result(result_id):

    result = Result.query.get(result_id)

    if not result:

        return jsonify({
            "error":
                "Result not found."
        }), 404

    db.session.delete(result)
    db.session.commit()

    return jsonify({

        "message":
            "Result deleted successfully."

    })


# ==========================================
# RUN APPLICATION
# ==========================================

if __name__ == "__main__":

    import webbrowser
    from threading import Timer

    def open_browser():

        webbrowser.open_new(
            "http://127.0.0.1:5000/"
        )

    Timer(
        1,
        open_browser
    ).start()

    app.run(
        debug=True
    )
