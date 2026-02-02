let selectedRow = null;
const STORAGE_KEY = 'employeeData';

window.onload = function () {
  loadData();
};

function onFormSubmit() {
  event.preventDefault();

  if (!validateForm()) return;

  let data = getFormData();

  if (selectedRow === null) {
    insertRecord(data);
  } else {
    updateRecord(data);
  }

  saveData();
  resetForm();
}

function getFormData() {
  let hobbies = [];
  let hobbyInputs = document.querySelectorAll(
    "#hobbies input[type='checkbox']",
  );

  for (let i = 0; i < hobbyInputs.length; i++) {
    if (hobbyInputs[i].checked) {
      hobbies.push(hobbyInputs[i].nextElementSibling.innerText);
    }
  }

  let genderValue = '';
  if (document.getElementById('male').checked) genderValue = 'male';
  if (document.getElementById('female').checked) genderValue = 'female';

  return {
    name: document.getElementById('name').value,
    email: document.getElementById('email').value,
    address: document.querySelector('textarea').value,
    phone: document.getElementById('ph.no').value,
    gender: genderValue,
    hobbies: hobbies.join(', '),
    designation: document.getElementById('designation').value,
  };
}

function insertRecord(data) {
  let table =
    document.getElementById('storeList').tBodies[0] ||
    document
      .getElementById('storeList')
      .appendChild(document.createElement('tbody'));

  let row = table.insertRow();

  row.insertCell(0).innerHTML = data.name;
  row.insertCell(1).innerHTML = data.email;
  row.insertCell(2).innerHTML = data.address;
  row.insertCell(3).innerHTML = data.phone;
  row.insertCell(4).innerHTML = data.gender;
  row.insertCell(5).innerHTML = data.hobbies;
  row.insertCell(6).innerHTML = data.designation;
  row.insertCell(7).innerHTML =
    '<button onclick="onEdit(this)">Edit</button> ' +
    '<button onclick="onDelete(this)">Delete</button>';
}

function onEdit(btn) {
  selectedRow = btn.parentElement.parentElement;

  document.getElementById('name').value = selectedRow.cells[0].innerHTML;
  document.getElementById('email').value = selectedRow.cells[1].innerHTML;
  document.querySelector('textarea').value = selectedRow.cells[2].innerHTML;
  document.getElementById('ph.no').value = selectedRow.cells[3].innerHTML;

  document.getElementById('male').checked = false;
  document.getElementById('female').checked = false;
  document.getElementById(selectedRow.cells[4].innerHTML).checked = true;

  let hobbyInputs = document.querySelectorAll(
    "#hobbies input[type='checkbox']",
  );
  let hobbyText = selectedRow.cells[5].innerHTML;

  for (let i = 0; i < hobbyInputs.length; i++) {
    hobbyInputs[i].checked =
      hobbyText.indexOf(hobbyInputs[i].nextElementSibling.innerText) !== -1;
  }

  document.getElementById('designation').value = selectedRow.cells[6].innerHTML;

  document.querySelector("input[type='submit']").value = 'Update';
}

function updateRecord(data) {
  selectedRow.cells[0].innerHTML = data.name;
  selectedRow.cells[1].innerHTML = data.email;
  selectedRow.cells[2].innerHTML = data.address;
  selectedRow.cells[3].innerHTML = data.phone;
  selectedRow.cells[4].innerHTML = data.gender;
  selectedRow.cells[5].innerHTML = data.hobbies;
  selectedRow.cells[6].innerHTML = data.designation;
}

function onDelete(btn) {
  if (confirm('Are you sure you want to delete this record?')) {
    let row = btn.parentElement.parentElement;
    document.getElementById('storeList').deleteRow(row.rowIndex);
    saveData();
    resetForm();
  }
}

function resetForm() {
  document.querySelector('form').reset();
  selectedRow = null;
  document.querySelector("input[type='submit']").value = 'Submit';
}

function validateForm() {
  let name = document.getElementById('name').value;
  let email = document.getElementById('email').value;
  let phone = document.getElementById('ph.no').value;
  let designation = document.getElementById('designation').value;

  if (name === '') {
    alert('Name is required');
    return false;
  }

  if (email === '' || email.indexOf('@') === -1 || email.indexOf('.') === -1) {
    alert('Enter valid email');
    return false;
  }

  if (phone === '' || phone.length !== 10) {
    alert('Phone number must be 10 digits');
    return false;
  }

  if (
    !document.getElementById('male').checked &&
    !document.getElementById('female').checked
  ) {
    alert('Select gender');
    return false;
  }

  if (designation === 'Select an designation') {
    alert('Select designation');
    return false;
  }

  return true;
}

function saveData() {
  let tbody = document.getElementById('storeList').tBodies[0];
  if (!tbody) return;

  let data = [];

  for (let i = 0; i < tbody.rows.length; i++) {
    let row = tbody.rows[i];
    data.push({
      name: row.cells[0].innerHTML,
      email: row.cells[1].innerHTML,
      address: row.cells[2].innerHTML,
      phone: row.cells[3].innerHTML,
      gender: row.cells[4].innerHTML,
      hobbies: row.cells[5].innerHTML,
      designation: row.cells[6].innerHTML,
    });
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function loadData() {
  let data = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  for (let i = 0; i < data.length; i++) {
    insertRecord(data[i]);
  }
}
