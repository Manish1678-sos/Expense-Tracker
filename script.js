document.addEventListener("DOMContentLoaded", () => {
    const expenseForm = document.getElementById("expense-form");
    const expenseNameInput = document.getElementById("expense-name");
    const expenseAmountInput = document.getElementById("expense-amount");
    const expenseList = document.getElementById("expense-list");
    const totalAmountDisplay = document.getElementById("total-amount");

    let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
    
    // Prothomei data render kora
    renderExpenses();
    updateTotal();

    expenseForm.addEventListener('submit', (e) => {
        e.preventDefault();
        // .value byabohar korun
        const name = expenseNameInput.value.trim();
        const amount = parseFloat(expenseAmountInput.value.trim());

        if (name !== "" && !isNaN(amount) && amount > 0) {
            const newExpense = {
                id: Date.now(),
                name: name,
                amount: amount
            };
            expenses.push(newExpense);
            saveExpensesTolocal();
            renderExpenses();
            updateTotal();

            expenseNameInput.value = "";
            expenseAmountInput.value = "";
        }
    });

    function renderExpenses() {
        expenseList.innerHTML = "";
        expenses.forEach(expense => {
            const li = document.createElement('li');
            // data-id thik kora hoyeche
            li.innerHTML = `
                ${expense.name} - $${expense.amount.toFixed(2)}
                <button data-id="${expense.id}">Delete</button>
            `;
            expenseList.appendChild(li);
        });
    }

    function calculateTotal() {
        return expenses.reduce((sum, expense) => sum + expense.amount, 0);
    }

    function saveExpensesTolocal() {
        localStorage.setItem('expenses', JSON.stringify(expenses));
    }

    function updateTotal() {
        const total = calculateTotal();
        totalAmountDisplay.textContent = total.toFixed(2);
    }

    expenseList.addEventListener('click', (e) => {
        if (e.target.tagName === "BUTTON") {
            // data-id parse kora
            const expenseId = parseInt(e.target.getAttribute("data-id"));
            // filter syntax thik kora hoyeche
            expenses = expenses.filter(expense => expense.id !== expenseId);
            
            saveExpensesTolocal();
            renderExpenses();
            updateTotal();
        }
    });
});