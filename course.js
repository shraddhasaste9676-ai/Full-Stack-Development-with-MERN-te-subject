export class Course {

    constructor(courseId, courseName, duration) {
        this.courseId = courseId;
        this.courseName = courseName;
        this.duration = duration;
    }

    displayCourse() {
        return `
            <div class="course-card">
                <h3>${this.courseName}</h3>
                <p>Course ID: ${this.courseId}</p>
                <p>Duration: ${this.duration}</p>
            </div>
        `;
    }
}