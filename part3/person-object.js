let person = {
    name: "Timurs",
    age: 17,
    isStudent: true
};

console.log("Vārds (dot notation):", person.name);
console.log("Vārds (bracket notation):", person["name"]);

if (person.age >= 18) {
    console.log("Persona ir pilngadīga.");
} else {
    console.log("Persona NAV pilngadīga.");
}

if (person.isStudent) {
    console.log("Persona ir students.");
} else {
    console.log("Persona nav students.");
}

person.course = "PT2024";

console.log("Atjaunināts objekts:", person);