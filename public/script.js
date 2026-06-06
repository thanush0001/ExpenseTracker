let expenseChart;

document.getElementById('expenseForm').addEventListener('submit', async (e) => {

    e.preventDefault();

    const expense = {
        date: document.getElementById('date').value,
        expenseName: document.getElementById('expenseName').value,
        category: document.getElementById('category').value,
        amount: document.getElementById('amount').value
    };

    try {

        const response = await fetch(
            '/addExpense',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(expense)
            }
        );

        const data = await response.json();

        alert(data.message);

        document.getElementById('expenseForm').reset();

    }
    catch(error) {

        alert("ERROR: " + error.message);

    }

});

async function loadAllExpenses() {

    try {

        const response = await fetch('/expenses');

        const expenses = await response.json();

        let total = 0;

        expenses.forEach(expense => {
            total += Number(expense.amount);
        });

        document.getElementById('totalExpense').textContent =
            `₹${total}`;

        document.getElementById('transactionCount').textContent =
            expenses.length;

        let recentHtml = '';

        expenses
            .slice(-5)
            .reverse()
            .forEach(expense => {

                recentHtml += `
                <div class="transaction-card">
                    <span>${expense.expenseName}</span>
                    <span>₹${expense.amount}</span>
                </div>
                `;

            });

        if(expenses.length === 0){

            recentHtml = `
            <div class="transaction-card">
                No Recent Transactions
            </div>
            `;

        }

        document.getElementById(
            'recentTransactions'
        ).innerHTML = recentHtml;

        /* Pie Chart */

        const categoryTotals = {};

        expenses.forEach(expense => {

            if(categoryTotals[expense.category]){

                categoryTotals[expense.category] +=
                    Number(expense.amount);

            }
            else{

                categoryTotals[expense.category] =
                    Number(expense.amount);

            }

        });

        const labels = Object.keys(categoryTotals);
        const values = Object.values(categoryTotals);

        const chartCanvas =
            document.getElementById('expenseChart');

        if(chartCanvas){

            if(expenseChart){
                expenseChart.destroy();
            }

            if(labels.length > 0){

                expenseChart = new Chart(chartCanvas, {

                    type: 'pie',

                    data: {

                        labels: labels,

                        datasets: [{

                            data: values,

                            backgroundColor: [
                                '#3B82F6',
                                '#8B5CF6',
                                '#06B6D4',
                                '#10B981',
                                '#F59E0B',
                                '#EF4444',
                                '#EC4899',
                                '#14B8A6'
                            ]

                        }]

                    },

                    options: {

                        responsive: true,

                        plugins: {

                            legend: {

                                labels: {
                                    color: 'white'
                                }

                            }

                        }

                    }

                });

            }

        }

        /* Expense Table */

        let html = `
        <table>
            <thead>
                <tr>
                    <th>Date</th>
                    <th>Expense Name</th>
                    <th>Category</th>
                    <th>Amount</th>
                </tr>
            </thead>
            <tbody>
        `;

        expenses.forEach(expense => {

            html += `
            <tr>
                <td>${expense.date}</td>
                <td>${expense.expenseName}</td>
                <td>${expense.category}</td>
                <td>₹${expense.amount}</td>
            </tr>
            `;

        });

        html += `
            </tbody>
        </table>
        `;

        if(expenses.length === 0){

            html = `
            <div class="transaction-card">
                No Expenses Found
            </div>
            `;

        }

        document.getElementById(
            'monthlyReport'
        ).innerHTML = html;

    }
    catch(error) {

        alert("Error loading expenses");

        console.log(error);

    }

}

async function clearExpenses() {

    const confirmDelete = confirm(
        "Are you sure you want to delete all expenses?"
    );

    if(!confirmDelete) return;

    try {

        const response = await fetch(
            '/clearExpenses',
            {
                method: 'DELETE'
            }
        );

        const data = await response.json();

        alert(data.message);

        document.getElementById('monthlyReport').innerHTML = '';

        document.getElementById('recentTransactions').innerHTML = '';

        document.getElementById('totalExpense').textContent = '₹0';

        document.getElementById('transactionCount').textContent = '0';

        if(expenseChart){
            expenseChart.destroy();
        }

    }
    catch(error) {

        alert("Error deleting expenses");

        console.log(error);

    }

}

window.onload = () => {

    document.getElementById('totalExpense').textContent = '₹0';

    document.getElementById('transactionCount').textContent = '0';

};