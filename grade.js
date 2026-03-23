let marks = 55;

if (marks >= 60 && marks <= 100) {
  console.log("Result: PASS");
  console.log("Grade: 1st Class");
}
else if (marks >= 40 && marks < 60) {
  console.log("Result: PASS");
  console.log("Grade: 2nd Class");
}
else if (marks >= 0 && marks < 40) {
  console.log("Result: FAIL");
}
else {
  console.log("Invalid marks");
}
