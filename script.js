const salesData = [12000, 18000, 15000, 22000, 30000];
const revenueData = [55000, 62000, 60000, 72000, 85000];
const customerData = [230, 280, 260, 350, 420];
const growthData = ["18%", "22%", "20%", "30%", "40%"];


const sales = document.getElementById("sales");
const revenue = document.getElementById("revenue");
const customers = document.getElementById("customers");
const growth = document.getElementById("growth");

const monthSelect = document.getElementById("monthSelect");


monthSelect.addEventListener("change", () => {

    const index = monthSelect.value;

    sales.innerText = "₹" + salesData[index];
    revenue.innerText = "₹" + revenueData[index];
    customers.innerText = customerData[index];
    growth.innerText = growthData[index];

});


// DARK MODE

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

});


// BAR CHART

new Chart(document.getElementById("barChart"), {

    type: "bar",

    data: {

        labels: ["Jan", "Feb", "Mar", "Apr", "May"],

        datasets: [{
            label: "Sales",
            data: salesData,
            backgroundColor: [
                "red",
                "blue",
                "green",
                "orange",
                "purple"
            ]
        }]
    },

    options: {
        responsive: true,
        animation: {
            duration: 2000
        }
    }

});



// LINE CHART

new Chart(document.getElementById("lineChart"), {

    type: "line",

    data: {

        labels: ["Jan", "Feb", "Mar", "Apr", "May"],

        datasets: [{
            label: "Revenue",
            data: revenueData,
            borderColor: "blue",
            fill: false,
            tension: 0.4
        }]
    },

    options: {
        responsive: true,
        animation: {
            duration: 2000
        }
    }

});




// DOUGHNUT CHART

new Chart(document.getElementById("doughnutChart"), {

    type: "doughnut",

    data: {

        labels: ["Electronics", "Fashion", "Groceries"],

        datasets: [{
            data: [40, 30, 30],

            backgroundColor: [
                "blue",
                "green",
                "orange"
            ]
        }]
    },

    options: {
        responsive: true
    }

});