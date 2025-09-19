// Function to add a new row with input fields
function addRow() {
  const tableBody = document.querySelector("#myTable tbody");
  const newRow = tableBody.insertRow();
  newRow.id = "newEntryRow"; // Add an ID to easily select this row later

  // Cell for Name input
  const nameCell = newRow.insertCell(0);
  nameCell.innerHTML = `<input type="text" id="newName" placeholder="Enter Name">`;

  // Cell for Email input
  const emailCell = newRow.insertCell(1);
  emailCell.innerHTML = `<input type="email" id="newEmail" placeholder="Enter Email">`;

  // Cell for the Save button
  const actionCell = newRow.insertCell(2);
  actionCell.innerHTML = `<button onclick="saveRow()">Save</button>`;
}

// Function to save the data from the input row
function saveRow() {
  const nameInput = document.getElementById("newName");
  const emailInput = document.getElementById("newEmail");

  const name = nameInput.value;
  const email = emailInput.value;

  // Basic validation to check if fields are not empty
  if (name === "" || email === "") {
    alert("Name and Email fields cannot be empty.");
    return;
  }

  const tableBody = document.querySelector("#myTable tbody");

  // Create a new row to display the data
  const dataRow = tableBody.insertRow();
  const nameDisplayCell = dataRow.insertCell(0);
  const emailDisplayCell = dataRow.insertCell(1);
  const actionCell = dataRow.insertCell(2);

  nameDisplayCell.textContent = name;
  emailDisplayCell.textContent = email;
  actionCell.textContent = ""; // No action button for displayed data yet

  // Remove the temporary input row
  const newEntryRow = document.getElementById("newEntryRow");
   newEntryRow.remove();
}

// Attach the addRow function to the button click event
document.getElementById("addRowButton").addEventListener("click", addRow);