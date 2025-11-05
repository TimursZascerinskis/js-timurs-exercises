let car = {
  marka: "Toyota",
  modelis: "Corolla",
  gads: 2012
};

console.log("Marka (dot notation):", car.marka);
console.log("Modelis (dot notation):", car.modelis);

console.log("Marka (bracket notation):", car["marka"]);
console.log("Modelis (bracket notation):", car["modelis"]);

let currentYear = new Date().getFullYear();

let carAge = currentYear - car.gads;

if (carAge > 10) {
  console.log("Automobiļš ir vecāks par 10 gadiem (" + carAge + " gadi).");
} else {
  console.log("Automobiļš nav vecāks par 10 gadiem (" + carAge + " gadi).");
}

if (car.marka === "Toyota") {
  console.log("Šī ir Toyota automašīna.");
}

car.owner = "nezināms";

console.log("Atjaunināts objekts:", car);
