// Predefined array (you can change this to numbers or names)
const dataArray = ["Aarav", "Priya", "Rohan", "Sneha", "Karan", "Neha", "Vikram", "Ananya"];

const searchInput = document.getElementById("searchInput");
const arrayContainer = document.getElementById("arrayContainer");
const resultMessage = document.getElementById("resultMessage");

// Display the array elements on the page
function renderArray(matchIndices = []) {
  arrayContainer.innerHTML = "";

  dataArray.forEach((item, index) => {
    const box = document.createElement("div");
    box.className = "array-item";
    box.textContent = item;

    if (matchIndices.includes(index)) {
      box.classList.add("highlight");
    }

    arrayContainer.appendChild(box);
  });
}

// Search through the array based on user input
function searchArray() {
  const query = searchInput.value.trim();

  if (query === "") {
    renderArray();
    resultMessage.className = "result-message not-found";
    resultMessage.textContent = "Please enter a value to search.";
    return;
  }

  // Case-insensitive search to find all matching indices
  const matchedIndices = [];
  dataArray.forEach((item, index) => {
    if (String(item).toLowerCase() === query.toLowerCase()) {
      matchedIndices.push(index);
    }
  });

  if (matchedIndices.length > 0) {
    renderArray(matchedIndices);
    resultMessage.className = "result-message found";
    resultMessage.textContent = `Found "${query}" at index: ${matchedIndices.join(", ")}`;
  } else {
    renderArray();
    resultMessage.className = "result-message not-found";
    resultMessage.textContent = "Not Found";
  }
}

// Allow pressing "Enter" to search
searchInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    searchArray();
  }
});

// Initial render
renderArray();
