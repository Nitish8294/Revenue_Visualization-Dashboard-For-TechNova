// Correction the whole core 
// Correction the whole core

document.addEventListener('DOMContentLoaded', () => {
    const ctx = document.getElementById('myChart').getContext('2d');
    const cxt1 = document.getElementById('myChart1').getContext('2d');
    const cxt2 = document.getElementById('myChart2').getContext('2d');

    const months = ['January', 'February', 'March', 'April', 'May', 'June'];
    const revenue = [50000,60000,55000,70000,65000,80000];
    const expenses = [30000,35000,32000,40000,38000,45000];
    const profit = [20000,25000,23000,30000,27000,35000];

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: months,
            datasets: [
                {
                    label: 'Revenue',
                    data: revenue,
                    borderColor: 'rgba(75, 192, 192, 1)',
                    fill: false
                },
                {
                    label: 'Expenses',
                    data: expenses,
                    borderColor: 'rgba(255, 99, 132, 1)',
                    fill: false
                },
                {
                    label: 'Profit',
                    data: profit,
                    borderColor: 'rgba(54, 162, 235, 1)',
                    fill: false
                }
            ]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });

    // ctx1 is a bar chart showing revenue
    new Chart(cxt1, {
        type: 'bar',
        data: {
            labels: months,
            datasets: [
                {
                    label: 'Revenue',
                    data: revenue,
                    backgroundColor: 'rgba(75, 192, 192, 0.5)',
                    borderColor: 'rgba(75, 192, 192, 1)',
                    borderWidth: 1
                }
            ]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });

    // ctx2 is a pie chart showing distribution for June
    new Chart(cxt2, {
        type: 'pie',
        data: {
            labels: ['Revenue', 'Expenses', 'Profit'],
            datasets: [
                {
                    label: 'June',
                    data: [revenue[5], expenses[5], profit[5]],
                    backgroundColor: [
                        'rgba(75, 192, 192, 0.5)',
                        'rgba(255, 99, 132, 0.5)',
                        'rgba(54, 162, 235, 0.5)'
                    ],
                    borderColor: [
                        'rgba(75, 192, 192, 1)',
                        'rgba(255, 99, 132, 1)',
                        'rgba(54, 162, 235, 1)'
                    ],
                    borderWidth: 1
                }
            ]
        },
        options: {
            responsive: true
        }
    });
});
 