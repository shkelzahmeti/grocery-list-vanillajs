// ****** SELECT ITEMS **********

const alertEl = document.querySelector(".alert");
const formEl = document.querySelector(".grocery-form");
const groceryEl = document.getElementById("grocery");
const submitBtnEl = document.querySelector(".submit-btn");
const containerEl = document.querySelector(".grocery-container");
const listEl = document.querySelector(".grocery-list");
const clearBtnEl = document.querySelector(".clear-btn");

// edit option
let editElement;
let editFlag = false;
let editID = "";

// ****** EVENT LISTENERS **********

// submit form
formEl.addEventListener("submit", addItem);
clearBtnEl.addEventListener("click", clearItems);
window.addEventListener("DOMContentLoaded", setupItems);

// ****** FUNCTIONS **********

function createListItem(id, value) {
  const element = document.createElement("article");
  element.classList.add("grocery-item");
  const attr = document.createAttribute("data-id");
  attr.value = id;
  element.setAttributeNode(attr);
  element.innerHTML = `
       <p class="title">${value}</p>
       <div class="btn-container">
          <button type="button" class="edit-btn">
            <i class="fas fa-edit"></i>
          </button>
          <button type="button" class="delete-btn">
            <i class="fas fa-trash"></i>
          </button>
       </div>
    `;
  // (added later)
  const deleteBtn = element.querySelector(".delete-btn");
  const editBtn = element.querySelector(".edit-btn");
  deleteBtn.addEventListener("click", deleteItem);
  editBtn.addEventListener("click", editItem);
  // append child
  listEl.appendChild(element);
}

function addItem(e) {
  e.preventDefault();
  const value = groceryEl.value;
  const id = new Date().getTime().toString(); //don't do this on serious projects

  if (value && !editFlag) {
    // console.log("Add item to list");
    // as we have an article, we'll create an article
    // (we moved this part into the function above)
    createListItem(id, value);
    displayAlert("item added to list", "success");
    // show container
    containerEl.classList.add("show-container");
    // add to local storage
    addToLocalStorage(id, value);
    // set back to default
    setBackToDefault();
  } else if (value && editFlag) {
    // console.log("Editing");
    editElement.innerHTML = value;
    displayAlert("value edited", "success");
    // edit local storage
    editLocalStorage(editID, value);
    setBackToDefault();
  } else {
    // console.log("Empty value");
    displayAlert("please enter value", "danger");
  }
}

// display alert
function displayAlert(text, action) {
  alertEl.textContent = text;
  alertEl.classList.add(`alert-${action}`);
  setTimeout(() => {
    alertEl.textContent = "";
    alertEl.classList.remove(`alert-${action}`);
  }, 1000);
}

// clear items
function clearItems() {
  const items = document.querySelectorAll(".grocery-item");
  if (items.length > 0) {
    items.forEach((item) => {
      listEl.removeChild(item);
    });
  }
  containerEl.classList.remove("show-container");
  displayAlert("empty list", "danger");
  setBackToDefault();
  // localStorage.removeItem(list);
}

// delete function
function deleteItem(e) {
  // console.log("item deleted");
  const parent = e.currentTarget.closest(".grocery-item");
  const id = parent.dataset.id;
  // console.log(parent);
  listEl.removeChild(parent);

  if (listEl.children.length === 1) {
    containerEl.classList.remove("show-container");
  }
  displayAlert("item deleted", "danger");
  setBackToDefault();
  // remove from local storage
  removeFromLocalStorage(id);
}

// edit function
function editItem(e) {
  // console.log("edit item");
  const parent = e.currentTarget.closest(".grocery-item");
  editElement = parent.querySelector(".title");
  // set form value
  groceryEl.value = editElement.innerHTML;
  editFlag = true;
  editID = parent.dataset.id;
  submitBtnEl.textContent = "edit";
}

// set back to default
function setBackToDefault() {
  // console.log("set back to default");
  groceryEl.value = "";
  editFlag = false;
  editID = "";
  submitBtnEl.textContent = "submit";
}

// ****** LOCAL STORAGE **********

// add to local storage
function addToLocalStorage(id, value) {
  const grocery = { id, value };
  let items = getLocalStorage();
  items.push(grocery);
  localStorage.setItem("list", JSON.stringify(items));
}

function getLocalStorage() {
  return localStorage.getItem("list")
    ? JSON.parse(localStorage.getItem("list"))
    : [];
}

function removeFromLocalStorage(id) {
  let items = getLocalStorage();

  items = items.filter(function (item) {
    if (item.id !== id) {
      return item;
    }
  });

  localStorage.setItem("list", JSON.stringify(items));
}
function editLocalStorage(id, value) {
  let items = getLocalStorage();

  items = items.map(function (item) {
    if (item.id === id) {
      item.value = value;
    }
    return item;
  });
  localStorage.setItem("list", JSON.stringify(items));
}

// ****** SETUP ITEMS **********

function setupItems() {
  let items = getLocalStorage();
  if (items.length > 0) {
    items.forEach((item) => {
      createListItem(item.id, item.value);
    });
    containerEl.classList.add("show-container");
  }
}
