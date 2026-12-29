import { Student } from './student.js';
import { Course } from './course.js';

// Sample student data
const studentData = [
    {
        id: 101,
        name: "Rahul",
        marks: [85, 90, 80],
        course: "JavaScript"
    },
    {
        id: 102,
        name: "Priya",
        marks: [95, 88, 92],
        course: "Python"
    },
    {
        id: 103,
        name: "Amit",
        marks: [70, 75, 80],
        course: "Web Development"
    }
];

// Sample course data
const courses = [
    new Course(1, "JavaScript", "3 Months"),
    new Course(2, "Python", "4 Months"),
    new Course(3, "Web Development", "6 Months")
];

// Promise to fetch student data
const fetchStudents = () => {

    return new Promise((resolve, reject) => {

        setTimeout(() => {
            if (studentData.length > 0) {
                resolve(studentData);
            } else {
                reject("No student data available!");
            }
        }, 1000);

    });
};

// Async/Await function
const loadStudents = async () => {

    const output = document.getElementById("studentData");

    output.innerHTML = "<p>Loading student data...</p>";

    try {

        const data = await fetchStudents();

        let html = "<h2>Student Records</h2>";

        // Destructuring
        data.forEach(({ id, name, marks, course }) => {

            const student = new Student(
                id, name, marks, course
            );

            html += student.display();

        });

        html += "<h2>Available Courses</h2>";

        courses.forEach(course => {
            html += course.displayCourse();
        });

        output.innerHTML = html;

    } catch (error) {

        output.innerHTML = `<p>Error: ${error}</p>`;

    }
};

document.getElementById("loadBtn").addEventListener("click", loadStudents);