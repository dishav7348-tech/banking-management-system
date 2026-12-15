let balance = 1000.0;

const balanceEl = document.getElementById("balance");
const amountEl = document.getElementById("amount");
const messageEl = document.getElementById("message");
const historyEl = document.getElementById("history");

function updateUI(msg, isError = false) {
  balanceEl.textContent = balance.toFixed(2);
  messageEl.textContent = msg;
  messageEl.style.color = isError ? "crimson" : "green";
}

function addHistory(type, amount) {
  const li = document.createElement("li");
  li.textContent = `${type}: ₹${amount.toFixed(2)} (Balance: ₹${balance.toFixed(2)})`;
  historyEl.prepend(li);
}

document.getElementById("depositBtn").addEventListener("click", () => {
  const amount = parseFloat(amountEl.value);
  if (isNaN(amount) || amount <= 0) {
    updateUI("Enter a valid amount greater than 0.", true);
    return;
  }
  balance += amount;
  addHistory("Deposit", amount);
  updateUI(`Deposited ₹${amount.toFixed(2)} successfully.`);
  amountEl.value = "";
});

document.getElementById("withdrawBtn").addEventListener("click", () => {
  const amount = parseFloat(amountEl.value);
  if (isNaN(amount) || amount <= 0) {
    updateUI("Enter a valid amount greater than 0.", true);
    return;
  }
  if (amount > balance) {
    updateUI("Insufficient funds.", true);
    return;
  }
  balance -= amount;
  addHistory("Withdrawal", amount);
  updateUI(`Withdrew ₹${amount.toFixed(2)} successfully.`);
  amountEl.value = "";
});