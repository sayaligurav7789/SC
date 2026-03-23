class studegrade {
    name: string;
    marks: number[];

    constructor(name: string, marks: number[]) {
        this.name = name;
        this.marks = marks;
    }

    calculateAverage(): number {
        let total = 0;

        for (let i = 0; i < this.marks.length; i++) {
            total += this.marks[i];
        }

        return total / this.marks.length;
    }

    displayResult(): void {
        const avg = this.calculateAverage();

        console.log(`Student Name: ${this.name}`);
        console.log(`Average Marks: ${avg}`);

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
    }
}

const obj = new studegrade("Sayali", [95, 90, 90, 85]);

obj.displayResult();