console.log("Skripts ielādēts!");
console.log("Timurs"); 

const input = document.getElementById("nameInput");
const button = document.getElementById("printBtn");

function printName() {
  console.log("Mans vārds: Timurs"); 
}

function printInputValue() {
  console.log("Input vērtība:", input.value);
}

button.addEventListener("click", printInputValue);

input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") printInputValue();
});
