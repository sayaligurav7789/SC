var studRes = /** @class */ (function () {
    function studRes(name, marks) {
        this.name = name;
        this.marks = marks;
    }
    studRes.prototype.DisplayResult = function () {
        if (this.marks > 100 || this.marks < 0) {
            console.log("Invalid marks entered.");
        }
        else if (this.marks >= 75) {
            console.log("".concat(this.name, " passed with Distinction."));
        }
        else if (this.marks >= 60) {
            console.log("".concat(this.name, " passed with First Class."));
        }
        else if (this.marks >= 40) {
            console.log("".concat(this.name, " passed."));
        }
        else {
            console.log("".concat(this.name, " failed."));
        }
    };
    return studRes;
}());
var student = new studRes("Sayali", 82);
student.DisplayResult();
