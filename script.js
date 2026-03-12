const form = document.getElementById("customerForm");
const tableBody = document.getElementById("tableBody");

const totalCount = document.getElementById("totalCount");
const convertedCount = document.getElementById("convertedCount");
const pendingCount = document.getElementById("pendingCount");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const statusInput = document.getElementById("status");
const followUpInput = document.getElementById("followUp");

const searchInput = document.getElementById("search");
const filterSelect = document.getElementById("filter");


// SAFE LOCAL STORAGE LOAD
let customers = JSON.parse(localStorage.getItem("customers")) || [];
let editId = null;

// DISPLAY CUSTOMERS
function displayCustomers(data = customers) {

    tableBody.innerHTML = "";

    data.forEach(customer => {

        const row = document.createElement("tr");

        row.innerHTML = `
        <td>${customer.name}</td>
        <td>${customer.email}</td>
        <td>${customer.phone}</td>
        <td>${customer.status}</td>
        <td>${customer.followUp}</td>
        <td>
            <button onclick="editCustomer(${customer.id})">Edit</button>
            <button onclick="deleteCustomer(${customer.id})">Delete</button>
        </td>
        `;

        tableBody.appendChild(row);

    });

    updateDashboard();
}



// ADD / UPDATE CUSTOMER
form.addEventListener("submit", function (e) {

    e.preventDefault();

    const customer = {

        id: editId ? editId : Date.now(),

        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        phone: phoneInput.value.trim(),
        status: statusInput.value,
        followUp: followUpInput.value

    };



    if (editId) {

        customers = customers.map(c =>
            c.id === editId ? customer : c
        );

        editId = null;

    } else {

        customers.push(customer);

    }



    localStorage.setItem("customers", JSON.stringify(customers));

    form.reset();

    displayCustomers();

});



// DELETE CUSTOMER
function deleteCustomer(id) {

    customers = customers.filter(c => c.id !== id);

    localStorage.setItem("customers", JSON.stringify(customers));

    displayCustomers();

}



// EDIT CUSTOMER
function editCustomer(id) {

    const customer = customers.find(c => c.id === id);

    if (!customer) return;

    nameInput.value = customer.name;
    emailInput.value = customer.email;
    phoneInput.value = customer.phone;
    statusInput.value = customer.status;
    followUpInput.value = customer.followUp;

    editId = id;

}



// SEARCH CUSTOMER
searchInput.addEventListener("input", function () {

    const value = this.value.toLowerCase();

    const filtered = customers.filter(c =>
        c.name.toLowerCase().includes(value)
    );

    displayCustomers(filtered);

});



// FILTER CUSTOMER
filterSelect.addEventListener("change", function () {

    const value = this.value;

    if (value === "All") {

        displayCustomers();

    } else {

        const filtered = customers.filter(c => c.status === value);

        displayCustomers(filtered);

    }

});



// DASHBOARD UPDATE
function updateDashboard() {

    totalCount.textContent = customers.length;

    const converted = customers.filter(
        c => c.status === "Converted"
    ).length;

    convertedCount.textContent = converted;

    const pending = customers.filter(
        c => c.status === "Follow Up"
    ).length;

    pendingCount.textContent = pending;

}



// INITIAL LOAD
displayCustomers();