let rows = 5;

// Upper pyramid
for (let i = 1; i <= rows; i++) {
  let pattern = "";

  // spaces
  for (let s = rows - i; s > 0; s--) {
    pattern += " ";
  }

  // stars
  for (let j = 1; j <= (2 * i - 1); j++) {
    pattern += "*";
  }

  console.log(pattern);
}

// Lower pyramid
for (let i = rows - 1; i >= 1; i--) {
  let pattern = "";

  // spaces
  for (let s = rows - i; s > 0; s--) {
    pattern += " ";
  }

  // stars
  for (let j = 1; j <= (2 * i - 1); j++) {
    pattern += "*";
  }

  console.log(pattern);
}
