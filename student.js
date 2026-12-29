export class Student {

    constructor(id, name, marks, course) {
        this.id = id;
        this.name = name;
        this.marks = marks;
        this.course = course;
    }

    // Arrow function for calculating average
    getAverage = () => {
        return this.marks.reduce((a, b) => a + b, 0)
               / this.marks.length;
    };

    // Arrow function for calculating grade
    getGrade = () => {
        let avg = this.getAverage();

        if (avg >= 90) return "A+";
        if (avg >= 80) return "A";
        if (avg >= 70) return "B";
        if (avg >= 60) return "C";
        return "D";
    };

    display() {
        return `
            <div class="student-card">
                <h3>${this.name}</h3>
                <p><b>ID:</b> ${this.id}</p>
                <p><b>Course:</b> ${this.course}</p>
                <p><b>Marks:</b> ${this.marks.join(", ")}</p>
                <p><b>Average:</b> ${this.getAverage().toFixed(2)}</p>
                <p><b>Grade:</b> ${this.getGrade()}</p>
            </div>
        `;
    }
}