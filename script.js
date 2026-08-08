const expenseForm = document.querySelector("#expense-form");
const expenseTitle = document.querySelector("#expensiveTitle");
const expenseAmount = document.querySelector("#expenseAmount");
const expenseCategory = document.querySelector("#expenseCategory");
const filterCategory = document.querySelector("#filterCategory");
const expenseList = document.querySelector("#expenseList");
const totalAmountDisplay = document.querySelector("#total-amount");

let expenses = JSON.parse(localStorage.getItem("expenses_data")) || [];

expenseForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const titleValue = expenseTitle.value.trim();
  const amountValue = Number(expenseAmount.value);
  const categoryValue = expenseCategory.value;

  const newExpense = {
    id: Date.now(),
    title: titleValue,
    amount: amountValue,
    category: categoryValue
  };

  expenses.push(newExpense);
  saveAndRender();

  expenseTitle.value = "";
  expenseAmount.value = "";
  expenseCategory.value = "";
});

function saveAndRender() {
  localStorage.setItem("expenses_data", JSON.stringify(expenses));
  renderExpenses();
}
function renderExpenses() {
  expenseList.innerHTML = "";

  const selectedCategory = filterCategory.value;
  const filteredExpenses = expenses.filter(function (expense) {
    if (selectedCategory === "All") {
      return true;
    }
    return expense.category === selectedCategory;
  });

  let total = 0;

  filteredExpenses.forEach(function (expense) {
    total += expense.amount;

    const li = document.createElement("li");
    li.innerHTML = `
      <span>${expense.title} (${expense.category}) - PKR ${expense.amount.toFixed(2)}</span>
      <button onclick="deleteExpense(${expense.id})">Delete</button>
    `;
    expenseList.appendChild(li);
  });

  totalAmountDisplay.textContent = `PKR ${total.toFixed(2)}`;
}
function deleteExpense(id) {
  expenses = expenses.filter(function (expense) {
    return expense.id !== id;
  });
  saveAndRender();
}

filterCategory.addEventListener("change", function () {
  renderExpenses();
});

renderExpenses();