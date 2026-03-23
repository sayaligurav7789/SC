class studRes {
    name: string;
    marks: number;

    constructor(name: string, marks: number) {
        this.name = name;
        this.marks = marks;
    }

    DisplayResult(): void {
        if (this.marks > 100 || this.marks < 0) {
            console.log("Invalid marks entered.");
        } 
        else if (this.marks >= 75) {
            console.log(`${this.name} passed with Distinction.`);
        } 
        else if (this.marks >= 60) {
            console.log(`${this.name} passed with First Class.`);
        } 
        else if (this.marks >= 40) {
            console.log(`${this.name} passed.`);
        } 
        else {
            console.log(`${this.name} failed.`);
        }
    }
}

const student = new studRes("Sayali", 82);
student.DisplayResult();