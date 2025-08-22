// --- Simulated Database in Local Storage ---
let menuItems = JSON.parse(localStorage.getItem("menuItems")) || [];

// --- Simulated API Functions ---
function apiCreateItem(item) {
  return new Promise((resolve) => {
    setTimeout(() => {
      menuItems.push(item);
      localStorage.setItem("menuItems", JSON.stringify(menuItems));
      resolve(item);
    }, 300);
  });
}

function apiGetAllItems() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(menuItems);
    }, 200);
  });
}

function apiDeleteItem(index) {
  return new Promise((resolve) => {
    setTimeout(() => {
      menuItems.splice(index, 1);
      localStorage.setItem("menuItems", JSON.stringify(menuItems));
      resolve(true);
    }, 300);
  });
}

function apiUpdateItem(index, updatedItem) {
  return new Promise((resolve) => {
    setTimeout(() => {
      menuItems[index] = updatedItem;
      localStorage.setItem("menuItems", JSON.stringify(menuItems));
      resolve(updatedItem);
    }, 300);
  });
}

// --- Display Items ---
function displayItems() {
  apiGetAllItems().then(items => {
    const tbody = document.querySelector("#menuTable tbody");
    tbody.innerHTML = "";
    items.forEach((item, index) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${item.name}</td>
        <td>${item.desc}</td>
        <td>${item.category}</td>
        <td>₹${item.price}</td>
        <td>${item.availability}</td>
        <td>
          <button onclick="editItem(${index})">Edit</button>
          <button onclick="deleteItem(${index})">Delete</button>
        </td>
      `;
      tbody.appendChild(row);
    });
  });
}

// --- Add/Update Item ---
document.getElementById("menuForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("itemName").value;
  const desc = document.getElementById("itemDesc").value;
  const category = document.getElementById("itemCategory").value;
  const price = parseFloat(document.getElementById("itemPrice").value);
  const availability = document.getElementById("itemAvailability").value;
  const editIndex = document.getElementById("editIndex").value;

  const newItem = { name, desc, category, price, availability };

  if (editIndex) {
    apiUpdateItem(editIndex, newItem).then(() => {
      displayItems();
      document.getElementById("menuForm").reset();
      document.getElementById("editIndex").value = "";
    });
  } else {
    apiCreateItem(newItem).then(() => {
      displayItems();
      document.getElementById("menuForm").reset();
    });
  }
});

// --- Edit Item ---
function editItem(index) {
  const item = menuItems[index];
  document.getElementById("itemName").value = item.name;
  document.getElementById("itemDesc").value = item.desc;
  document.getElementById("itemCategory").value = item.category;
  document.getElementById("itemPrice").value = item.price;
  document.getElementById("itemAvailability").value = item.availability;
  document.getElementById("editIndex").value = index;
}

// --- Delete Item ---
function deleteItem(index) {
  if (confirm("Are you sure you want to delete this item?")) {
    apiDeleteItem(index).then(() => displayItems());
  }
}

// Initial Display
displayItems();