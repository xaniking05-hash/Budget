let expenses = [];
let budgets = {
  Spending: 0,
  Saving: 0,
  Giving: 0
};

document.getElementById('expense-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const desc = document.getElementById('desc').value;
  const amount = parseFloat(document.getElementById('amount').value);
  const category = document.getElementById('category').value;

  if (!desc || !amount || !category) return;

  expenses.push({ desc, amount, category });
  renderExpenses();
  this.reset();
});

function updateBudgets() {
  budgets.Spending = parseFloat(document.getElementById('budget-spending').value || 0);
  budgets.Saving = parseFloat(document.getElementById('budget-saving').value || 0);
  budgets.Giving = parseFloat(document.getElementById('budget-giving').value || 0);
  renderExpenses();
}

function renderExpenses() {
  const list = document.getElementById('expense-list');
  const totalsDiv = document.getElementById('totals');
  list.innerHTML = '';
  let totals = { Spending: 0, Saving: 0, Giving: 0 };

  expenses.forEach(exp => {
    totals[exp.category] += exp.amount;
    const li = document.createElement('li');
    li.textContent = `${exp.category}: $${exp.amount.toFixed(2)} - ${exp.desc}`;
    list.appendChild(li);
  });

  totalsDiv.innerHTML = `
    <p>Spending: $${totals.Spending.toFixed(2)} / $${budgets.Spending}</p>
    <p>Saving: $${totals.Saving.toFixed(2)} / $${budgets.Saving}</p>
    <p>Giving: $${totals.Giving.toFixed(2)} / $${budgets.Giving}</p>
  `;
}
