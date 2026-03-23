let units = parseInt(prompt("Enter total units consumed:"));
let bill = 0;

if (units >= 0 && units <= 100) {
  bill = units * 1;
}
else if (units <= 200) {
  bill = (100 * 1) + (units - 100) * 2;
}
else if (units > 200) {
  bill = (100 * 1) + (100 * 2) + (units - 200) * 3;
}
else {
  alert("Invalid units");
}

alert("Total Electricity Bill = ₹" + bill);
