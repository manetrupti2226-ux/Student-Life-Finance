const incomeInput = document.getElementById('income');
const housingInput = document.getElementById('housing');
const foodInput = document.getElementById('food');
const transportInput = document.getElementById('transport');
const suppliesInput = document.getElementById('supplies');
const leisureInput = document.getElementById('leisure');
const calculateBtn = document.getElementById('calculateBtn');
const budgetResult = document.getElementById('budgetResult');

calculateBtn.addEventListener('click', () => {
  const income = Number(incomeInput.value);
  const housing = Number(housingInput.value);
  const food = Number(foodInput.value);
  const transport = Number(transportInput.value);
  const supplies = Number(suppliesInput.value);
  const leisure = Number(leisureInput.value);

  const totalExpenses = housing + food + transport + supplies + leisure;
  const balance = income - totalExpenses;
  const formatted = balance.toLocaleString(undefined, { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

  if (balance >= 0) {
    budgetResult.textContent = `You have ${formatted} left after expenses.`;
    budgetResult.style.color = '#166534';
  } else {
    budgetResult.textContent = `You are over budget by ${formatted.replace('-', '')}.`;
    budgetResult.style.color = '#b91c1c';
  }
});
