let inputString = "sveiki";

function reverseString(str) {
    return str.split("").reverse().join("");
}

console.log("Oriģināls: " + inputString);
console.log("Apgriezts: " + reverseString(inputString));

let reversedWithLoop = "";
for (let i = inputString.length - 1; i >= 0; i--) {
    reversedWithLoop += inputString[i];
}

console.log("Apgriezts (ar ciklu): " + reversedWithLoop);