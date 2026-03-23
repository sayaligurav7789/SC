// Variables to store account data
let accountName = "";
let accountNumber = "";
let accountBalance = 0;
let accountCreated = false;

function createAccount() {
  accountName = document.getElementById("name").value;
  accountNumber = document.getElementById("number").value;
  accountBalance = Number(document.getElementById("balance").value);

  accountCreated = true;
  showDetails();
  showMessage("Account created successfully!");
}

function depositMoney() {
  if (!accountCreated) {
    showMessage("Create an account first!", true);
    return;
  }

  let amount = Number(document.getElementById("deposit").value);
  accountBalance += amount;

  showDetails();
  showMessage("Money deposited");
}

function withdrawMoney() {
  if (!accountCreated) {
    showMessage("Create an account first!", true);
    return;
  }

  let amount = Number(document.getElementById("withdraw").value);

  if (amount > accountBalance) {
    showMessage("Not enough balance!", true);
    return;
  }

  accountBalance -= amount;
  showDetails();
  showMessage("Money withdrawn");
}

function showDetails() {
  document.getElementById("details").innerHTML =
    "Name: " + accountName + "<br>" +
    "Account No: " + accountNumber + "<br>" +
    "Balance: ₹" + accountBalance;
}

function showMessage(text, isError = false) {
  let msg = document.getElementById("message");
  msg.textContent = text;
  msg.style.color = isError ? "red" : "green";
}
