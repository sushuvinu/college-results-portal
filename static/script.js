// ==========================================
// COLLEGE RESULTS APP
// ==========================================


// ==========================================
// PAGE ELEMENTS
// ==========================================

const loginPage = document.getElementById("loginPage");
const dashboard = document.getElementById("dashboard");
const adminDashboard = document.getElementById("adminDashboard");


// ==========================================
// CURRENT USER
// ==========================================

let currentStudentId = null;
let currentAdminStudentId = null;


// ==========================================
// HELPER
// ==========================================

function escapeHtml(value) {

    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

}


// ==========================================
// UPDATE TOTAL STUDENTS
// ==========================================

async function updateTotalStudents() {

    const totalStudents =
        document.getElementById("totalStudents");

    if (!totalStudents) return;

    try {

        const response =
            await fetch("/api/students");

        const students =
            await response.json();

        if (response.ok) {

            totalStudents.textContent =
                students.length;

        }

    } catch (error) {

        console.error(
            "Unable to load students:",
            error
        );

    }

}


// ==========================================
// STUDENT LOGIN
// ==========================================

const loginForm =
    document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener(
        "submit",
        async function (event) {

            event.preventDefault();

            const studentId =
                document
                    .getElementById("studentId")
                    .value
                    .trim()
                    .toUpperCase();

            const password =
                document
                    .getElementById("password")
                    .value
                    .trim();

            const errorMessage =
                document.getElementById(
                    "errorMessage"
                );

            try {

                const response =
                    await fetch("/api/students");

                const students =
                    await response.json();

                if (!response.ok) {

                    throw new Error(
                        "Unable to load students"
                    );

                }

                const student =
                    students.find(
                        function (item) {

                            return (
                                item.student_id === studentId &&
                                item.password === password
                            );

                        }
                    );


                if (!student) {

                    errorMessage.textContent =
                        "Invalid Student ID or Password.";

                    return;

                }


                // Save logged-in student
                currentStudentId =
                    student.student_id;


                errorMessage.textContent = "";


                // Hide login
                loginPage.classList.add(
                    "hidden"
                );


                // Show student dashboard
                dashboard.classList.remove(
                    "hidden"
                );


                // Load student details
                loadStudentInformation(
                    student
                );


                // Load ONLY this student's results
                loadStudentResults();


            } catch (error) {

                console.error(error);

                errorMessage.textContent =
                    "Unable to connect to server.";

            }

        }
    );

}


// ==========================================
// LOAD STUDENT INFORMATION
// ==========================================

function loadStudentInformation(student) {

    const studentCard =
        document.querySelector(
            ".student-card"
        );

    if (!studentCard) return;


    const avatar =
        studentCard.querySelector(
            ".avatar"
        );

    const heading =
        studentCard.querySelector(
            "h2"
        );

    const paragraphs =
        studentCard.querySelectorAll(
            "p"
        );


    const name =
        student.name || "";


    // Create initials
    const initials =
        name
            .trim()
            .split(/\s+/)
            .map(
                word =>
                    word.charAt(0)
            )
            .join("")
            .substring(0, 2)
            .toUpperCase();


    if (avatar) {

        avatar.textContent =
            initials;

    }


    if (heading) {

        heading.textContent =
            student.name;

    }


    if (paragraphs[0]) {

        paragraphs[0].textContent =
            "Student ID: " +
            student.student_id;

    }


    if (paragraphs[1]) {

        paragraphs[1].textContent =
            student.course;

    }


    // Statistics

    const statBoxes =
        document.querySelectorAll(
            ".stat-box"
        );


    if (statBoxes.length >= 3) {

        statBoxes[0]
            .querySelector("strong")
            .textContent =
            student.cgpa || "-";


        statBoxes[1]
            .querySelector("strong")
            .textContent =
            student.percentage
                ? student.percentage + "%"
                : "-";


        statBoxes[2]
            .querySelector("strong")
            .textContent =
            "6";

    }

}


// ==========================================
// STUDENT LOGOUT
// ==========================================

const logoutBtn =
    document.getElementById(
        "logoutBtn"
    );

if (logoutBtn) {

    logoutBtn.addEventListener(
        "click",
        function () {

            currentStudentId = null;


            dashboard.classList.add(
                "hidden"
            );


            loginPage.classList.remove(
                "hidden"
            );


            document.getElementById(
                "studentId"
            ).value = "";


            document.getElementById(
                "password"
            ).value = "";


            document.getElementById(
                "errorMessage"
            ).textContent = "";


            // Clear results

            const resultTable =
                document.getElementById(
                    "resultTable"
                );

            if (resultTable) {

                resultTable.innerHTML = "";

            }


            const resultSummary =
                document.getElementById(
                    "resultSummary"
                );

            if (resultSummary) {

                resultSummary.innerHTML = "";

            }

        }
    );

}


// ==========================================
// ADMIN LOGIN
// ==========================================

const adminLoginBtn =
    document.getElementById(
        "adminLoginBtn"
    );

if (adminLoginBtn) {

    adminLoginBtn.addEventListener(
        "click",
        async function () {

            const username =
                document
                    .getElementById("adminUsername")
                    .value
                    .trim();

            const password =
                document
                    .getElementById("adminPassword")
                    .value
                    .trim();

            const adminMessage =
                document.getElementById(
                    "adminMessage"
                );


            if (
                username === "admin" &&
                password === "admin123"
            ) {

                adminMessage.textContent = "";


                loginPage.classList.add(
                    "hidden"
                );


                adminDashboard.classList.remove(
                    "hidden"
                );


                await updateTotalStudents();


            } else {

                adminMessage.textContent =
                    "Invalid admin username or password.";

            }

        }
    );

}


// ==========================================
// ADMIN LOGOUT
// ==========================================

const adminLogoutBtn =
    document.getElementById(
        "adminLogoutBtn"
    );

if (adminLogoutBtn) {

    adminLogoutBtn.addEventListener(
        "click",
        function () {

            currentAdminStudentId = null;


            adminDashboard.classList.add(
                "hidden"
            );


            loginPage.classList.remove(
                "hidden"
            );


            document.getElementById(
                "adminUsername"
            ).value = "";


            document.getElementById(
                "adminPassword"
            ).value = "";


            document.getElementById(
                "adminMessage"
            ).textContent = "";


            document.getElementById(
                "studentSearch"
            ).value = "";


            document.getElementById(
                "studentResult"
            ).innerHTML = `
                <h3>Search for a student</h3>
                <p>Enter a Student ID above.</p>
            `;


            document
                .getElementById(
                    "adminResultsSection"
                )
                .classList.add(
                    "hidden"
                );

        }
    );

}


// ==========================================
// ADMIN SEARCH STUDENT
// ==========================================

const searchStudentBtn =
    document.getElementById(
        "searchStudentBtn"
    );

if (searchStudentBtn) {

    searchStudentBtn.addEventListener(
        "click",
        async function () {

            const searchId =
                document
                    .getElementById("studentSearch")
                    .value
                    .trim()
                    .toUpperCase();

            const studentResult =
                document.getElementById(
                    "studentResult"
                );


            if (!searchId) {

                studentResult.innerHTML = `
                    <h3>Please Enter Student ID</h3>
                    <p>Enter a student ID to search.</p>
                `;

                return;

            }


            try {

                const response =
                    await fetch(
                        "/api/students"
                    );

                const students =
                    await response.json();


                const student =
                    students.find(
                        item =>
                            item.student_id === searchId
                    );


                if (!student) {

                    studentResult.innerHTML = `
                        <h3>Student Not Found</h3>

                        <p>
                            No student found with ID:
                            <strong>
                                ${escapeHtml(searchId)}
                            </strong>
                        </p>
                    `;

                    document
                        .getElementById(
                            "adminResultsSection"
                        )
                        .classList.add(
                            "hidden"
                        );

                    return;

                }


                studentResult.innerHTML = `

                    <h3>
                        ${escapeHtml(student.name)}
                    </h3>

                    <p>
                        Student ID:
                        ${escapeHtml(student.student_id)}
                    </p>

                    <p>
                        Course:
                        ${escapeHtml(student.course)}
                    </p>

                    <p>
                        CGPA:
                        ${escapeHtml(student.cgpa || "-")}
                    </p>

                    <p>
                        Percentage:
                        ${escapeHtml(
                            student.percentage || "-"
                        )}%
                    </p>

                    <button
                        type="button"
                        id="viewStudentBtn"
                    >
                        View Results
                    </button>

                    <button
                        type="button"
                        id="editStudentBtn"
                    >
                        Edit
                    </button>

                    <button
                        type="button"
                        id="deleteStudentBtn"
                    >
                        Delete
                    </button>

                `;


                // View Results

                document
                    .getElementById(
                        "viewStudentBtn"
                    )
                    .addEventListener(
                        "click",
                        function () {

                            showAdminResults(
                                student
                            );

                        }
                    );


                // Edit Student

                document
                    .getElementById(
                        "editStudentBtn"
                    )
                    .addEventListener(
                        "click",
                        function () {

                            editStudent(
                                student
                            );

                        }
                    );


                // Delete Student

                document
                    .getElementById(
                        "deleteStudentBtn"
                    )
                    .addEventListener(
                        "click",
                        function () {

                            deleteStudent(
                                student.student_id
                            );

                        }
                    );


            } catch (error) {

                console.error(error);

                studentResult.innerHTML = `
                    <p>
                        Unable to connect to server.
                    </p>
                `;

            }

        }
    );

}


// ==========================================
// EDIT STUDENT
// ==========================================

async function editStudent(student) {

    const name =
        prompt(
            "Enter student name:",
            student.name
        );

    if (name === null) return;


    const course =
        prompt(
            "Enter course:",
            student.course
        );

    if (course === null) return;


    const cgpa =
        prompt(
            "Enter CGPA:",
            student.cgpa
        );

    if (cgpa === null) return;


    const percentage =
        prompt(
            "Enter percentage:",
            student.percentage
        );

    if (percentage === null) return;


    try {

        const response =
            await fetch(
                `/api/students/${student.student_id}`,
                {
                    method: "PUT",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body: JSON.stringify({

                        name:
                            name.trim(),

                        course:
                            course.trim(),

                        cgpa:
                            cgpa.trim(),

                        percentage:
                            percentage.trim()

                    })

                }
            );


        const data =
            await response.json();


        if (response.ok) {

            alert(
                "Student updated successfully."
            );


            document.getElementById(
                "studentSearch"
            ).value =
                student.student_id;


            document
                .getElementById(
                    "searchStudentBtn"
                )
                .click();


            updateTotalStudents();


        } else {

            alert(
                data.error ||
                "Unable to update student."
            );

        }

    } catch (error) {

        console.error(error);

        alert(
            "Server connection error."
        );

    }

}


// ==========================================
// DELETE STUDENT
// ==========================================

async function deleteStudent(studentId) {

    const confirmDelete =
        confirm(
            `Are you sure you want to delete ${studentId}?`
        );


    if (!confirmDelete) return;


    try {

        const response =
            await fetch(
                `/api/students/${studentId}`,
                {
                    method: "DELETE"
                }
            );


        const data =
            await response.json();


        if (response.ok) {

            alert(
                "Student deleted successfully."
            );


            document.getElementById(
                "studentResult"
            ).innerHTML = `

                <h3>
                    Student Deleted
                </h3>

                <p>
                    ${escapeHtml(studentId)}
                    was deleted successfully.
                </p>

            `;


            document
                .getElementById(
                    "adminResultsSection"
                )
                .classList.add(
                    "hidden"
                );


            updateTotalStudents();


        } else {

            alert(
                data.error ||
                "Unable to delete student."
            );

        }

    } catch (error) {

        console.error(error);

        alert(
            "Server connection error."
        );

    }

}


// ==========================================
// ADD NEW STUDENT
// ==========================================

const addStudentBtn =
    document.getElementById(
        "addStudentBtn"
    );

if (addStudentBtn) {

    addStudentBtn.addEventListener(
        "click",
        async function () {

            const id =
                document
                    .getElementById("newStudentId")
                    .value
                    .trim()
                    .toUpperCase();

            const name =
                document
                    .getElementById("newStudentName")
                    .value
                    .trim();

            const course =
                document
                    .getElementById("newStudentCourse")
                    .value
                    .trim();

            const cgpa =
                document
                    .getElementById("newStudentCgpa")
                    .value
                    .trim();

            const percentage =
                document
                    .getElementById(
                        "newStudentPercentage"
                    )
                    .value
                    .trim();

            const message =
                document.getElementById(
                    "addStudentMessage"
                );


            if (
                !id ||
                !name ||
                !course ||
                !cgpa ||
                !percentage
            ) {

                message.textContent =
                    "Please fill all student details.";

                return;

            }


            try {

                const response =
                    await fetch(
                        "/api/students",
                        {
                            method: "POST",

                            headers: {
                                "Content-Type":
                                    "application/json"
                            },

                            body: JSON.stringify({

                                student_id:
                                    id,

                                name:
                                    name,

                                course:
                                    course,

                                password:
                                    "123456",

                                cgpa:
                                    cgpa,

                                percentage:
                                    percentage

                            })

                        }
                    );


                const data =
                    await response.json();


                if (response.ok) {

                    message.textContent =
                        `Student ${name} added successfully. Default password: 123456`;


                    document.getElementById(
                        "newStudentId"
                    ).value = "";


                    document.getElementById(
                        "newStudentName"
                    ).value = "";


                    document.getElementById(
                        "newStudentCourse"
                    ).value = "";


                    document.getElementById(
                        "newStudentCgpa"
                    ).value = "";


                    document.getElementById(
                        "newStudentPercentage"
                    ).value = "";


                    updateTotalStudents();


                } else {

                    message.textContent =
                        data.error ||
                        "Unable to add student.";

                }

            } catch (error) {

                console.error(error);

                message.textContent =
                    "Server connection error.";

            }

        }
    );

}


// ==========================================
// SHOW ADMIN RESULTS
// ==========================================

function showAdminResults(student) {

    currentAdminStudentId =
        student.student_id;


    const section =
        document.getElementById(
            "adminResultsSection"
        );

    const info =
        document.getElementById(
            "adminStudentInfo"
        );


    if (!section) return;


    if (info) {

        info.textContent =
            `${student.name} · ${student.student_id} · ${student.course}`;

    }


    section.classList.remove(
        "hidden"
    );


    const semester =
        document.getElementById(
            "adminSemester"
        );


    if (semester) {

        displayAdminResults(
            semester.value
        );

    }


    section.scrollIntoView({
        behavior: "smooth"
    });

}


// ==========================================
// LOAD ADMIN RESULTS
// ==========================================

async function displayAdminResults(semester) {

    const table =
        document.getElementById(
            "adminResultTable"
        );

    const summary =
        document.getElementById(
            "adminResultSummary"
        );


    if (
        !table ||
        !currentAdminStudentId
    ) {

        return;

    }


    table.innerHTML = `
        <tr>
            <td colspan="6">
                Loading results...
            </td>
        </tr>
    `;


    try {

        const response =
            await fetch(
                `/api/students/${currentAdminStudentId}/results?semester=${semester}`
            );


        const data =
            await response.json();


        if (!response.ok) {

            table.innerHTML = `
                <tr>
                    <td colspan="6">
                        ${escapeHtml(
                            data.error ||
                            "Unable to load results."
                        )}
                    </td>
                </tr>
            `;

            return;

        }


        const results =
            data.results || [];


        table.innerHTML = "";


        if (results.length === 0) {

            table.innerHTML = `
                <tr>
                    <td colspan="6">
                        No result available for
                        Semester ${semester}.
                    </td>
                </tr>
            `;


            summary.innerHTML = "";

            return;

        }


        let totalMarks = 0;
        let totalMaxMarks = 0;


        results.forEach(
            function (result) {

                totalMarks +=
                    Number(result.marks);

                totalMaxMarks +=
                    Number(result.max_marks);


                const row =
                    document.createElement(
                        "tr"
                    );


                row.innerHTML = `

                    <td>
                        ${escapeHtml(
                            result.subject
                        )}
                    </td>

                    <td>
                        ${result.max_marks}
                    </td>

                    <td>
                        ${result.marks}
                    </td>

                    <td>
                        ${escapeHtml(
                            result.grade
                        )}
                    </td>

                    <td>
                        ${escapeHtml(
                            result.status
                        )}
                    </td>

                    <td>

                        <button
                            type="button"
                            class="edit-result-btn"
                            data-id="${result.id}"
                        >
                            Edit
                        </button>

                        <button
                            type="button"
                            class="delete-result-btn"
                            data-id="${result.id}"
                        >
                            Delete
                        </button>

                    </td>

                `;


                table.appendChild(row);

            }
        );


        const percentage =
            totalMaxMarks > 0
                ? (
                    totalMarks /
                    totalMaxMarks *
                    100
                ).toFixed(1)
                : "0.0";


        summary.innerHTML = `

            <div class="result-summary">

                <strong>
                    Semester ${semester}
                </strong>

                <span>
                    Total:
                    ${totalMarks}/${totalMaxMarks}
                </span>

                <span>
                    Percentage:
                    ${percentage}%
                </span>

            </div>

        `;


        // ==================================
        // EDIT RESULT BUTTONS
        // ==================================

        document
            .querySelectorAll(
                ".edit-result-btn"
            )
            .forEach(
                button => {

                    button.addEventListener(
                        "click",
                        function () {

                            const resultId =
                                this.dataset.id;


                            const result =
                                results.find(
                                    item =>
                                        String(
                                            item.id
                                        ) ===
                                        String(
                                            resultId
                                        )
                                );


                            if (result) {

                                openEditResultForm(
                                    result
                                );

                            }

                        }
                    );

                }
            );


        // ==================================
        // DELETE RESULT BUTTONS
        // ==================================

        document
            .querySelectorAll(
                ".delete-result-btn"
            )
            .forEach(
                button => {

                    button.addEventListener(
                        "click",
                        function () {

                            deleteResult(
                                this.dataset.id,
                                semester
                            );

                        }
                    );

                }
            );


    } catch (error) {

        console.error(error);

        table.innerHTML = `
            <tr>
                <td colspan="6">
                    Server connection error.
                </td>
            </tr>
        `;

    }

}


// ==========================================
// ADMIN SEMESTER CHANGE
// ==========================================

const adminSemester =
    document.getElementById(
        "adminSemester"
    );

if (adminSemester) {

    adminSemester.addEventListener(
        "change",
        function () {

            displayAdminResults(
                this.value
            );

        }
    );

}


// ==========================================
// ADD RESULT BUTTON
// ==========================================

const addResultBtn =
    document.getElementById(
        "addResultBtn"
    );

if (addResultBtn) {

    addResultBtn.addEventListener(
        "click",
        function () {

            openAddResultForm();

        }
    );

}


// ==========================================
// OPEN ADD RESULT FORM
// ==========================================

function openAddResultForm() {

    const form =
        document.getElementById(
            "resultForm"
        );


    if (!form) return;


    form.classList.remove(
        "hidden"
    );


    document.getElementById(
        "resultFormTitle"
    ).textContent =
        "Add Result";


    document.getElementById(
        "editResultId"
    ).value = "";


    document.getElementById(
        "resultSemester"
    ).value =
        document.getElementById(
            "adminSemester"
        ).value;


    document.getElementById(
        "resultSubject"
    ).value = "";


    document.getElementById(
        "resultMaxMarks"
    ).value = "100";


    document.getElementById(
        "resultMarks"
    ).value = "";


    document.getElementById(
        "resultGrade"
    ).value = "";


    document.getElementById(
        "resultStatus"
    ).value = "Pass";


    document.getElementById(
        "resultFormMessage"
    ).textContent = "";


    form.scrollIntoView({
        behavior: "smooth"
    });

}


// ==========================================
// OPEN EDIT RESULT FORM
// ==========================================

function openEditResultForm(result) {

    const form =
        document.getElementById(
            "resultForm"
        );


    if (!form) return;


    form.classList.remove(
        "hidden"
    );


    document.getElementById(
        "resultFormTitle"
    ).textContent =
        "Edit Result";


    document.getElementById(
        "editResultId"
    ).value =
        result.id;


    document.getElementById(
        "resultSemester"
    ).value =
        result.semester;


    document.getElementById(
        "resultSubject"
    ).value =
        result.subject;


    document.getElementById(
        "resultMaxMarks"
    ).value =
        result.max_marks;


    document.getElementById(
        "resultMarks"
    ).value =
        result.marks;


    document.getElementById(
        "resultGrade"
    ).value =
        result.grade;


    document.getElementById(
        "resultStatus"
    ).value =
        result.status;


    document.getElementById(
        "resultFormMessage"
    ).textContent = "";


    form.scrollIntoView({
        behavior: "smooth"
    });

}


// ==========================================
// SAVE RESULT
// ==========================================

const saveResultBtn =
    document.getElementById(
        "saveResultBtn"
    );

if (saveResultBtn) {

    saveResultBtn.addEventListener(
        "click",
        async function () {

            if (!currentAdminStudentId) {

                alert(
                    "Please select a student first."
                );

                return;

            }


            const resultId =
                document.getElementById(
                    "editResultId"
                ).value;


            const semester =
                document.getElementById(
                    "resultSemester"
                ).value;


            const subject =
                document.getElementById(
                    "resultSubject"
                ).value
                .trim();


            const maxMarks =
                document.getElementById(
                    "resultMaxMarks"
                ).value;


            const marks =
                document.getElementById(
                    "resultMarks"
                ).value;


            const grade =
                document.getElementById(
                    "resultGrade"
                ).value
                .trim();


            const status =
                document.getElementById(
                    "resultStatus"
                ).value;


            const message =
                document.getElementById(
                    "resultFormMessage"
                );


            if (
                !semester ||
                !subject ||
                !maxMarks ||
                marks === ""
            ) {

                message.textContent =
                    "Please fill all required result details.";

                return;

            }


            if (
                Number(marks) >
                Number(maxMarks)
            ) {

                message.textContent =
                    "Marks cannot be greater than maximum marks.";

                return;

            }


            try {

                let response;


                // ==================================
                // EDIT RESULT
                // ==================================

                if (resultId) {

                    response =
                        await fetch(
                            `/api/results/${resultId}`,
                            {
                                method: "PUT",

                                headers: {
                                    "Content-Type":
                                        "application/json"
                                },

                                body:
                                    JSON.stringify({

                                        semester:
                                            Number(
                                                semester
                                            ),

                                        subject:
                                            subject,

                                        max_marks:
                                            Number(
                                                maxMarks
                                            ),

                                        marks:
                                            Number(
                                                marks
                                            ),

                                        grade:
                                            grade,

                                        status:
                                            status

                                    })

                            }
                        );


                } else {

                    // ==================================
                    // ADD RESULT
                    // ==================================

                    response =
                        await fetch(
                            `/api/students/${currentAdminStudentId}/results`,
                            {
                                method: "POST",

                                headers: {
                                    "Content-Type":
                                        "application/json"
                                },

                                body:
                                    JSON.stringify({

                                        semester:
                                            Number(
                                                semester
                                            ),

                                        subject:
                                            subject,

                                        max_marks:
                                            Number(
                                                maxMarks
                                            ),

                                        marks:
                                            Number(
                                                marks
                                            ),

                                        grade:
                                            grade,

                                        status:
                                            status

                                    })

                            }
                        );

                }


                const data =
                    await response.json();


                if (response.ok) {

                    message.textContent =
                        resultId
                            ? "Result updated successfully."
                            : "Result added successfully.";


                    setTimeout(
                        function () {

                            closeResultForm();


                            document.getElementById(
                                "adminSemester"
                            ).value =
                                semester;


                            displayAdminResults(
                                semester
                            );

                        },
                        500
                    );


                } else {

                    message.textContent =
                        data.error ||
                        "Unable to save result.";

                }

            } catch (error) {

                console.error(error);

                message.textContent =
                    "Server connection error.";

            }

        }
    );

}


// ==========================================
// CANCEL RESULT FORM
// ==========================================

const cancelResultBtn =
    document.getElementById(
        "cancelResultBtn"
    );

if (cancelResultBtn) {

    cancelResultBtn.addEventListener(
        "click",
        function () {

            closeResultForm();

        }
    );

}


// ==========================================
// CLOSE RESULT FORM
// ==========================================

function closeResultForm() {

    const form =
        document.getElementById(
            "resultForm"
        );


    if (form) {

        form.classList.add(
            "hidden"
        );

    }


    const message =
        document.getElementById(
            "resultFormMessage"
        );


    if (message) {

        message.textContent = "";

    }

}


// ==========================================
// DELETE RESULT
// ==========================================

async function deleteResult(
    resultId,
    semester
) {

    const confirmDelete =
        confirm(
            "Are you sure you want to delete this result?"
        );


    if (!confirmDelete) return;


    try {

        const response =
            await fetch(
                `/api/results/${resultId}`,
                {
                    method: "DELETE"
                }
            );


        const data =
            await response.json();


        if (response.ok) {

            alert(
                "Result deleted successfully."
            );


            displayAdminResults(
                semester
            );


        } else {

            alert(
                data.error ||
                "Unable to delete result."
            );

        }

    } catch (error) {

        console.error(error);

        alert(
            "Server connection error."
        );

    }

}


// ==========================================
// STUDENT SEMESTER CHANGE
// ==========================================

const semesterSelect =
    document.getElementById(
        "semester"
    );

if (semesterSelect) {

    semesterSelect.addEventListener(
        "change",
        function () {

            loadStudentResults();

        }
    );

}


// ==========================================
// LOAD STUDENT RESULTS
// ==========================================

async function loadStudentResults() {

    if (!currentStudentId) {

        return;

    }


    const semesterElement =
        document.getElementById(
            "semester"
        );


    const table =
        document.getElementById(
            "resultTable"
        );


    const summary =
        document.getElementById(
            "resultSummary"
        );


    if (
        !semesterElement ||
        !table
    ) {

        return;

    }


    const semester =
        semesterElement.value;


    table.innerHTML = `
        <tr>
            <td colspan="5">
                Loading results...
            </td>
        </tr>
    `;


    try {

        // IMPORTANT:
        // currentStudentId is used here.
        // Therefore every student gets
        // ONLY their own results.

        const response =
            await fetch(
                `/api/students/${currentStudentId}/results?semester=${semester}`
            );


        const data =
            await response.json();


        if (!response.ok) {

            table.innerHTML = `
                <tr>
                    <td colspan="5">
                        ${escapeHtml(
                            data.error ||
                            "Unable to load results."
                        )}
                    </td>
                </tr>
            `;

            return;

        }


        const results =
            data.results || [];


        table.innerHTML = "";


        if (results.length === 0) {

            table.innerHTML = `
                <tr>
                    <td colspan="5">
                        No result available for
                        Semester ${semester}.
                    </td>
                </tr>
            `;


            if (summary) {

                summary.innerHTML = "";

            }

            return;

        }


        let totalMarks = 0;
        let totalMaxMarks = 0;

        let hasFail = false;


        results.forEach(
            function (result) {

                totalMarks +=
                    Number(result.marks);

                totalMaxMarks +=
                    Number(result.max_marks);


                if (
                    String(
                        result.status
                    ).toLowerCase() ===
                    "fail"
                ) {

                    hasFail = true;

                }


                const row =
                    document.createElement(
                        "tr"
                    );


                row.innerHTML = `

                    <td>
                        ${escapeHtml(
                            result.subject
                        )}
                    </td>

                    <td>
                        ${result.max_marks}
                    </td>

                    <td>
                        ${result.marks}
                    </td>

                    <td>
                        ${escapeHtml(
                            result.grade
                        )}
                    </td>

                    <td>
                        ${escapeHtml(
                            result.status
                        )}
                    </td>

                `;


                table.appendChild(row);

            }
        );


        const percentage =
            totalMaxMarks > 0
                ? (
                    totalMarks /
                    totalMaxMarks *
                    100
                ).toFixed(1)
                : "0.0";


        const finalStatus =
            hasFail
                ? "Fail"
                : "Pass";


        if (summary) {

            summary.innerHTML = `

                <div class="result-summary">

                    <strong>
                        Semester ${semester}
                    </strong>

                    <span>
                        Total:
                        ${totalMarks}/${totalMaxMarks}
                    </span>

                    <span>
                        Percentage:
                        ${percentage}%
                    </span>

                    <span>
                        Result:
                        ${finalStatus}
                    </span>

                </div>

            `;

        }


    } catch (error) {

        console.error(error);

        table.innerHTML = `
            <tr>
                <td colspan="5">
                    Server connection error.
                </td>
            </tr>
        `;

    }

}


// ==========================================
// INITIAL LOAD
// ==========================================

updateTotalStudents();