var BankAccount = /** @class */ (function () {
    function BankAccount(owner, balance) {
        this.owner = owner;
        this.balance = balance;
    }
    BankAccount.prototype.deposit = function (amount) {
        if (amount > 0) {
            this.balance += amount;
            console.log("Deposited: \u20B9".concat(amount));
        }
        else {
            console.log("Invalid deposit amount");
        }
    };
    BankAccount.prototype.withdraw = function (amount) {
        if (amount <= this.balance) {
            this.balance -= amount;
            console.log("Withdrawn: \u20B9".concat(amount));
        }
        else {
            console.log("Insufficient balance");
        }
    };
    BankAccount.prototype.showBalance = function () {
        console.log("Account Holder: ".concat(this.owner));
        console.log("Current Balance: \u20B9".concat(this.balance));
    };
    return BankAccount;
}());
var account1 = new BankAccount("Sayali", 5000);
account1.deposit(2000);
account1.withdraw(1000);
account1.withdraw(10000);
account1.showBalance();
