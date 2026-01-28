// elements
let title = document.getElementById('title');
let price = document.getElementById('price');
let taxes = document.getElementById('taxes');
let ads = document.getElementById('ads');
let discount = document.getElementById('discount');
let total = document.getElementById('total');
let count = document.getElementById('count');
let category = document.getElementById('category');
let submit = document.getElementById('submit');
let tbody = document.getElementById('tbody');
let search = document.getElementById('search');

// states
let mood = 'create';
let temp;
let searchMood = 'title';

// localStorage
let dataPro = localStorage.product
    ? JSON.parse(localStorage.product)
    : [];

// ================= TOTAL =================
function getTotal() {
    if (price.value && taxes.value && ads.value) {
        let result = (+price.value + +taxes.value + +ads.value) - (+discount.value || 0);
        total.innerHTML = result;
        total.style.background = 'green';
    } else {
        total.innerHTML = '';
        total.style.background = 'red';
    }
}

// ================= VALIDATION =================
function isValid() {
    if (
        title.value.trim() === '' ||
        price.value === '' ||
        category.value.trim() === ''
    ) {
        alert("⚠️ Please fill Title, Price and Category");
        return false;
    }
    return true;
}

// disable create button if title empty
title.oninput = function () {
    submit.disabled = title.value.trim() === '';
};

// ================= CREATE / UPDATE =================
submit.onclick = function () {

    if (!isValid()) return; 

    let newPro = {
        title: title.value.trim(),
        price: price.value,
        taxes: taxes.value || 0,
        ads: ads.value || 0,
        discount: discount.value || 0,
        total: total.innerHTML,
        category: category.value.trim()
    };

    if (mood === 'create') {
        let c = count.value > 0 ? count.value : 1;
        for (let i = 0; i < c; i++) {
            dataPro.push(newPro);
        }
    } else {
        dataPro[temp] = newPro;
        mood = 'create';
        submit.innerHTML = 'Create';
        count.style.display = 'block';
    }

    localStorage.product = JSON.stringify(dataPro);
    clearData();
    showData();
};

// ================= CLEAR =================
function clearData() {
    title.value = '';
    price.value = '';
    taxes.value = '';
    ads.value = '';
    discount.value = '';
    count.value = '';
    category.value = '';
    total.innerHTML = '';
    submit.disabled = true;
}

// ================= READ =================
function showData() {
    let table = '';
    dataPro.forEach((p, i) => {
        table += `
        <tr>
            <td>${i + 1}</td>
            <td>${p.title}</td>
            <td>${p.price}</td>
            <td>${p.taxes}</td>
            <td>${p.ads}</td>
            <td>${p.discount}</td>
            <td>${p.total}</td>
            <td>${p.category}</td>
            <td><button onclick="updateData(${i})">Update</button></td>
            <td><button onclick="deleteData(${i})">Delete</button></td>
        </tr>
        `;
    });
    tbody.innerHTML = table;

    let deleteAll = document.getElementById('deleteAll');
    if (dataPro.length > 0) {
        deleteAll.innerHTML = `
            <button onclick="deleteAllData()">Delete All (${dataPro.length})</button>
        `;
    } else {
        deleteAll.innerHTML = '';
    }
}
showData();

// ================= DELETE =================
function deleteData(i) {
    if (confirm("Are you sure you want to delete this product?")) {
        dataPro.splice(i, 1);
        localStorage.product = JSON.stringify(dataPro);
        showData();
    }
}

function deleteAllData() {
    if (confirm("Are you sure you want to delete ALL products?")) {
        dataPro = [];
        localStorage.clear();
        showData();
    }
}

// ================= UPDATE =================
function updateData(i) {
    let p = dataPro[i];
    title.value = p.title;
    price.value = p.price;
    taxes.value = p.taxes;
    ads.value = p.ads;
    discount.value = p.discount;
    category.value = p.category;
    getTotal();

    count.style.display = 'none';
    submit.innerHTML = 'Update';
    submit.disabled = false;
    mood = 'update';
    temp = i;

    scroll({
        top: 0,
        behavior: 'smooth'
    });
}

// ================= SEARCH =================
function getSearchMood(moodType) {
    searchMood = moodType;
    search.placeholder = `Search by ${searchMood}`;
    search.value = '';
    search.focus();
    showData();
}

function searchData(value) {
    let table = '';
    dataPro.forEach((p, i) => {
        if (p[searchMood].toLowerCase().includes(value.toLowerCase())) {
            table += `
            <tr>
                <td>${i + 1}</td>
                <td>${p.title}</td>
                <td>${p.price}</td>
                <td>${p.taxes}</td>
                <td>${p.ads}</td>
                <td>${p.discount}</td>
                <td>${p.total}</td>
                <td>${p.category}</td>
                <td><button onclick="updateData(${i})">Update</button></td>
                <td><button onclick="deleteData(${i})">Delete</button></td>
            </tr>
            `;
        }
    });
    tbody.innerHTML = table;
}
