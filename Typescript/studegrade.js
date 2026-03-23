var Student = /** @class */ (function () {
    function Student(name, marks) {
        this.name = name;
        this.marks = marks;
    }
    // Function to calculate average
    Student.prototype.calculateAverage = function () {
        var total = 0;
        // Loop to sum marks
        for (var i = 0; i < this.marks.length; i++) {
            total += this.marks[i];
        }
        return total / this.marks.length;
    };
    // Function to display result
    Student.prototype.displayResult = function () {
        var avg = this.calculateAverage();
        console.log("Student Name: ".concat(this.name));
        console.log("Average Marks: ".concat(avg));
        if (avg >= 75) {
            console.log("Grade: A");
        }
        else if (avg >= 60) {
            console.log("Grade: B");
        }
        else if (avg >= 40) {
            console.log("Grade: C");
        }
        else {
            console.log("Grade: Fail");
        }
    };
    return Student;
}());
// Create object
var student1 = new Student("Sayali", [95, 90, 90, 85]);
// Call function
student1.displayResult();
