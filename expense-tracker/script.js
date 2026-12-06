const form = document.getElementById("expense-form");
const label = document.getElementById("label");
const amount = document.getElementById("amount");
const list = document.getElementById("list");
const total = document.getElementById("total");

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

form.addEventListener("submit", (e) => {
  e.preventDefault();

  let name = label.value;
  let price = Number(amount.value);

  if (name === "" || price <= 0) return;

  expenses.push({ name, price });

  form.reset();
  showExpenses();
});


const showExpenses = () => {
  list.innerHTML = "";
  sum = 0;

  expenses.forEach((item, index) => {
    list.innerHTML += `
            <li>
                ${item.name} - ₹${item.price}
                <button onclick="deleteExpense(${index})"><img src="logo2.svg" alt="#" id="logo2"></button>
            </li>
        `;

    sum = sum + item.price;
  });

  total.textContent = "₹" + sum;
  localStorage.setItem("expenses", JSON.stringify(expenses));
};


const deleteExpense = (index) => {
  expenses.splice(index, 1);
  showExpenses();
};

showExpenses();