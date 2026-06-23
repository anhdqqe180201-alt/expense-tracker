let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

renderExpenses();

function saveExpense() {

    const name = document.getElementById("name").value;
    const amount = document.getElementById("amount").value;
    const category = document.getElementById("category").value;
    const date = document.getElementById("date").value;
    const note = document.getElementById("note").value;
    const editIndex = document.getElementById("editIndex").value;

    if(name === "" || amount === "" || date === "") {
        alert("Please fill all required fields.");
        return;
    }

    const expense = {
        name,
        amount: parseFloat(amount),
        category,
        date,
        note
    };

    if(editIndex === "") {
        expenses.push(expense);
    } else {
        expenses[editIndex] = expense;
    }

    localStorage.setItem("expenses", JSON.stringify(expenses));

    clearForm();

    renderExpenses();
}

function renderExpenses() {

    const table = document.getElementById("expenseTable");

    table.innerHTML = "";

    expenses.forEach((expense, index) => {

        table.innerHTML += `
        <tr>
            <td>${expense.name}</td>
            <td>$${expense.amount}</td>
            <td>${expense.category}</td>
            <td>${expense.date}</td>
            <td>${expense.note}</td>
            <td>
                <button class="edit-btn" onclick="editExpense(${index})">
                    Edit
                </button>

                <button class="delete-btn" onclick="deleteExpense(${index})">
                    Delete
                </button>
            </td>
        </tr>
        `;
    });

    renderSummary();
}

function editExpense(index){

    const expense = expenses[index];

    document.getElementById("name").value = expense.name;
    document.getElementById("amount").value = expense.amount;
    document.getElementById("category").value = expense.category;
    document.getElementById("date").value = expense.date;
    document.getElementById("note").value = expense.note;

    document.getElementById("editIndex").value = index;
}

function deleteExpense(index){

    if(confirm("Delete this expense?")){

        expenses.splice(index,1);

        localStorage.setItem(
            "expenses",
            JSON.stringify(expenses)
        );

        renderExpenses();
    }
}

function renderSummary(){

    const summary = document.getElementById("summary");

    summary.innerHTML = "";

    const totals = {};

    expenses.forEach(expense => {

        if(!totals[expense.category]){
            totals[expense.category] = 0;
        }

        totals[expense.category] += expense.amount;
    });

    for(const category in totals){

        summary.innerHTML += `
        <li>
            <strong>${category}</strong>:
            $${totals[category].toFixed(2)}
        </li>
        `;
    }
}

function clearForm(){

    document.getElementById("name").value = "";
    document.getElementById("amount").value = "";
    document.getElementById("category").value = "Food";
    document.getElementById("date").value = "";
    document.getElementById("note").value = "";
    document.getElementById("editIndex").value = "";
}