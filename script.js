// Main Document //

let expenses = JSON.parse(localStorage.getItem("expenses")) || []; // Load expenses from localstorage when the page starts
displayExpenses(); // Display saved expenses immediately

function addExpense() {
    const nameInput = document.getElementById("expenseName");
    const amountInput = document.getElementById("expenseAmount");

    const name = nameInput.value.trim();
    const amount = Number(amountInput.value);

    if (name === "" || amount <= 0) {
        alert("Please enter valid details");
        return;
    }

    const expense = {
        id: Date.now(), // Unique ID
        name: name,
        amount: amount
    };

    expenses.push(expense);
    saveExpenses(); // Save to localstorage
    displayExpenses(); // Update UI
    nameInput.value = "";   // Clear inputs
    amountInput.value = ""; // Clear Inputs
}

function displayExpenses() {
    const list = document.getElementById("expenseList");
    const totalElement = document.getElementById("total");

    list.innerHTML = "";

    let total = 0;

    expenses.forEach((expense) => {
        total += expense.amount;

        const li = document.createElement("li");

        li.innerHTML = `
        <button class="delete-btn" onclick="deleteExpense(${expense.id})">
            Delete
        </button>
        <span>₹${expense.amount} - ${expense.name}</span>
        `;

        list.appendChild(li);
    });

    totalElement.textContent = total;
}

function deleteExpense(id) {
    expenses = expenses.filter(expense => expense.id !== id);
    saveExpenses(); // Save updated list
    displayExpenses(); // Refresh UI
}

function saveExpenses() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
}