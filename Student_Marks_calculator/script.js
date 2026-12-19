// Array to store student marks
let marksArray = [];

const markInput = document.getElementById("markInput");
const errorMsg = document.getElementById("errorMsg");
const marksList = document.getElementById("marksList");
const avgMark = document.getElementById("avgMark");
const maxMark = document.getElementById("maxMark");
const minMark = document.getElementById("minMark");

function addMark() {
  const value = markInput.value.trim();

  if (value === "") {
    errorMsg.textContent = "Please enter a mark.";
    return;
  }

  const mark = Number(value);
  if (isNaN(mark) || mark < 0 || mark > 100) {
    errorMsg.textContent = "Enter a valid number between 0 and 100.";
    return;
  }

  errorMsg.textContent = "";
  marksArray.push(mark);
  marksList.textContent = marksArray.join(", ");
  markInput.value = "";
  markInput.focus();
}

function calculateMarks() {
  if (marksArray.length === 0) {
    errorMsg.textContent = "Add at least one mark before calculating.";
    return;
  }

  errorMsg.textContent = "";

  const sum = marksArray.reduce((total, num) => total + num, 0);
  const average = (sum / marksArray.length).toFixed(2);
  const highest = Math.max(...marksArray);
  const lowest = Math.min(...marksArray);

  avgMark.textContent = average;
  maxMark.textContent = highest;
  minMark.textContent = lowest;
}

function resetAll() {
  marksArray = [];
  markInput.value = "";
  errorMsg.textContent = "";
  marksList.textContent = "None";
  avgMark.textContent = "-";
  maxMark.textContent = "-";
  minMark.textContent = "-";
  markInput.focus();
}

// Allow pressing "Enter" to add a mark
markInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    addMark();
  }
});

