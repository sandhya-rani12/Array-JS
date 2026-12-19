let namesArray = [];

const nameInput = document.getElementById("nameInput");
const namesList = document.getElementById("namesList");
const errorMsg = document.getElementById("errorMsg");

function renderNames() {
  namesList.innerHTML = "";

  if (namesArray.length === 0) {
    const emptyItem = document.createElement("li");
    emptyItem.className = "empty-state";
    emptyItem.textContent = "No names added yet.";
    namesList.appendChild(emptyItem);
    return;
  }

  namesArray.forEach((name, index) => {
    const li = document.createElement("li");
    li.textContent = `${index + 1}. ${name}`;
    namesList.appendChild(li);
  });
}

function addName() {
  const name = nameInput.value.trim();

  if (name === "") {
    errorMsg.textContent = "Please enter a name.";
    return;
  }

  errorMsg.textContent = "";
  namesArray.push(name);
  renderNames();

  nameInput.value = "";
  nameInput.focus();
}

function sortNames() {
  if (namesArray.length === 0) {
    errorMsg.textContent = "Add at least one name before sorting.";
    return;
  }

  errorMsg.textContent = "";
  namesArray.sort((a, b) => a.localeCompare(b, undefined, { sensitivity: "base" }));
  renderNames();
}

function resetNames() {
  namesArray = [];
  nameInput.value = "";
  errorMsg.textContent = "";
  renderNames();
  nameInput.focus();
}

nameInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    addName();
  }
});

renderNames();