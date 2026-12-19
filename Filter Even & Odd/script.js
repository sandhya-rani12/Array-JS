// Main and filtered arrays
let numbersArray = [];
let evenArray = [];
let oddArray = [];

const numberInput = document.getElementById("numberInput");
const errorMsg = document.getElementById("errorMsg");
const allNumbersEl = document.getElementById("allNumbers");
const evenListEl = document.getElementById("evenList");
const oddListEl = document.getElementById("oddList");

function addNumber() {
  const rawValue = numberInput.value.trim();

  if (rawValue === "") {
    errorMsg.textContent = "Please enter a number.";
    return;
  }

  const num = Number(rawValue);
  if (!Number.isInteger(num)) {
    errorMsg.textContent = "Please enter a valid whole number (integer).";
    return;
  }

  errorMsg.textContent = "";
  numbersArray.push(num);
  allNumbersEl.textContent = numbersArray.join(", ");

  // Filter into separate arrays
  evenArray = numbersArray.filter((n) => n % 2 === 0);
  oddArray = numbersArray.filter((n) => n % 2 !== 0);

  numberInput.value = "";
  numberInput.focus();
}

function showEven() {
  if (numbersArray.length === 0) {
    errorMsg.textContent = "Add numbers first to filter even values.";
    return;
  }

  errorMsg.textContent = "";
  evenListEl.textContent = evenArray.length > 0 ? evenArray.join(", ") : "No even numbers";
}

function showOdd() {
  if (numbersArray.length === 0) {
    errorMsg.textContent = "Add numbers first to filter odd values.";
    return;
  }

  errorMsg.textContent = "";
  oddListEl.textContent = oddArray.length > 0 ? oddArray.join(", ") : "No odd numbers";
}

function clearArrays() {
  numbersArray = [];
  evenArray = [];
  oddArray = [];

  numberInput.value = "";
  errorMsg.textContent = "";
  allNumbersEl.textContent = "None";
  evenListEl.textContent = "Empty";
  oddListEl.textContent = "Empty";
  numberInput.focus();
}

// Allow pressing Enter to add a number
numberInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    addNumber();
  }
});