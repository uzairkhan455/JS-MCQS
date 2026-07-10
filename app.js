
// Question 1: Variable Declarations and Initialization


let productName = "Laptop";
let price = 999.99;
let inStock = true;

console.log(productName, price, inStock);



// Question 2: Mathematical Operation


let remainder = 27 % 4;
let square = 12 ** 2;

let num1 = 8;
num1++;

let num2 = 15;
num2 -= 2;

console.log("Remainder:", remainder);
console.log("Square:", square);
console.log("Increment:", num1);
console.log("After -= 2:", num2);



// Question 3: String Concatenation and Case Conversion


let firstName = "alex";
let lastName = "SMITH";

let fullName = firstName + " " + lastName;

let properCase =
    fullName.charAt(0).toUpperCase() +
      fullName.slice(1).toLowerCase();

console.log("Proper Case:", properCase);
console.log("Length:", properCase.length);



// Question 4: if-else Conditional Logic


let temperature = 25;

if (temperature > 30) {
    console.log("Hot day");
} else if (temperature >= 20 && temperature <= 30) {
    console.log("Pleasant day");
} else {
    console.log("Cold day");
}



// Question 5: Comparison Operators


console.log(15 === "15");
console.log(20 > 15 && 20 < 25);
console.log(10 != 10 || 5 > 3);



// Question 6: Array Manipulation - Basics


let colors = ["red", "green", "blue"];

colors.push("yellow");
colors.shift();
colors.splice(1, 0, "purple");

console.log(colors);
console.log("Length:", colors.length);



// Question 7: Array Manipulation - splice()

let fruits = ["apple", "banana", "cherry", "date", "elderberry"];

// Remove cherry
fruits.splice(2, 1);

// Replace date with dragonfruit
fruits.splice(2, 1, "dragonfruit");

// Extract middle 3 elements
let middleFruits = fruits.slice(1, 4);

console.log("Updated Fruits:", fruits);
console.log("Middle Fruits:", middleFruits);



// Question 8: for Loop - Number Sequence


let sum = 0;

for (let i = 1; i <= 10; i++) {

    if (i === 5) {
        continue;
    }

    if (i === 8) {
        break;
    }

    console.log(i);
    sum += i;
}

console.log("Sum =", sum);

// Question 9: Nested for Loop - Pattern


for (let i = 1; i <= 5; i++) {
    let pattern = "";

    for (let j = 1; j <= i; j++) {
        pattern += "*";
    }

    console.log(pattern);
}



// Question 10: String Methods - Search and Extract


let text = "The quick brown fox jumps over the lazy dog";

console.log("Position of fox:", text.indexOf("fox"));
console.log("Extracted:", text.slice(10, 19));
console.log("Contains dog:", text.includes("dog"));
console.log("Character at position 10:", text.charAt(10));



// Question 11: String Replacement


let sentence = "I love JavaScript and JavaScript is awesome";

let replaceFirst = sentence.replace("JavaScript", "coding");
let replaceAll = sentence.replaceAll("JavaScript", "JS");
let replaceAwesome = sentence.replace("awesome", "AWESOME");

console.log(replaceFirst);
console.log(replaceAll);
console.log(replaceAwesome);



// Question 12: Number Rounding and Formatting


let num = 123.456789;

console.log("2 Decimal:", Number(num.toFixed(2)));
console.log("Nearest Integer:", Math.round(num));
console.log("Floor:", Math.floor(num));
console.log("Ceil:", Math.ceil(num));
console.log("4 Decimal Places:", num.toFixed(4));



// Question 13: Random Number Generation


let random1to100 = Math.floor(Math.random() * 100) + 1;

let randomDecimal = Math.random().toFixed(3);

let random50to75 = Math.floor(Math.random() * 26) + 50;

console.log("1-100:", random1to100);
console.log("Decimal:", randomDecimal);
console.log("50-75:", random50to75);



// Question 14: Type Conversion


let stringNumber = "123";
let floatString = "45.67";
let numberValue = 789;

let convertedNumber = Number(stringNumber);
let convertedFloat = parseFloat(floatString);
let convertedString = String(numberValue);
let booleanValue = Boolean("true");

console.log(convertedNumber, typeof convertedNumber);
console.log(convertedFloat, typeof convertedFloat);
console.log(convertedString, typeof convertedString);
console.log(booleanValue, typeof booleanValue);



// Question 15: Date and Time Operations


let currentDate = new Date();

console.log("Year:", currentDate.getFullYear());
console.log("Month:", currentDate.getMonth());
console.log("Day:", currentDate.getDate());
console.log("Hours:", currentDate.getHours());

let formattedDate =
    currentDate.getFullYear() +
    "-" +
    String(currentDate.getMonth() + 1).padStart(2, "0") +
    "-" +
    String(currentDate.getDate()).padStart(2, "0");

console.log("Formatted Date:", formattedDate);

let christmas = new Date(2024, 11, 25);

console.log("Specific Date:", christmas);



// Question 16: Function - Basic Calculator


function calculate(num1, num2, operator) {

    switch (operator) {

        case "+":
            return num1 + num2;

        case "-":
            return num1 - num2;

        case "*":
            return num1 * num2;

        case "/":
            if (num2 === 0) {
                return "Error: Division by zero";
            }
            return num1 / num2;

        default:
            return "Invalid Operator";
    }
}

console.log(calculate(10, 5, "+"));
console.log(calculate(10, 5, "-"));
console.log(calculate(10, 5, "*"));
console.log(calculate(10, 5, "/"));
console.log(calculate(10, 0, "/"));


// Question 17: Function - Local vs Global Variables


let globalCounter = 0;

function incrementCounter() {
    let globalCounter = 0; // Local Variable
    globalCounter++;

    console.log("Local Counter:", globalCounter);

    window.globalCounter++;
}

incrementCounter();
incrementCounter();

console.log("Global Counter:", globalCounter);



// Question 18: switch Statement - Day of Week


let dayNumber = 3;

switch (dayNumber) {
    case 0:
        console.log("Sunday");
        break;
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");
        break;
    case 5:
        console.log("Friday");
        break;
    case 6:
        console.log("Saturday");
        break;
    default:
        console.log("Invalid Day");
}



// Question 19: while Loop - Countdown


let count = 10;

while (count >= 1) {
    console.log(count);
    count--;
}

console.log("Blast off!");

let factorial = 1;
let i = 1;

while (i <= 5) {
    factorial *= i;
    i++;
}

console.log("Factorial of 5:", factorial);



// Question 20: do...while Loop - User Input Simulation


let enteredPassword = "";
let attempts = 0;

do {
    attempts++;

    if (attempts === 5) {
        enteredPassword = "secret123";
    }

    console.log("Attempt:", attempts);

} while (enteredPassword !== "secret123" && attempts < 5);

console.log("Password Accepted");



// Question 21: Array Methods with for Loop


let numbers = [12, 45, 78, 23, 56, 89, 34];

let max = numbers[0];
let total = 0;
let greaterThan50 = [];
let reversed = [];

for (let i = 0; i < numbers.length; i++) {

    if (numbers[i] > max) {
        max = numbers[i];
    }

    total += numbers[i];

    if (numbers[i] > 50) {
        greaterThan50.push(numbers[i]);
    }
}

for (let i = numbers.length - 1; i >= 0; i--) {
    reversed.push(numbers[i]);
}

console.log("Maximum:", max);
console.log("Average:", total / numbers.length);
console.log("Greater Than 50:", greaterThan50);
console.log("Reversed:", reversed);



// Question 22: Event Handling Simulation


function handleClick() {

    let username = document.getElementById("username").value;
    let greeting = document.getElementById("greeting");

    if (username.trim() === "") {
        alert("Please enter your name.");
    } else {
        greeting.innerHTML = "Welcome, " + username + "!";
        document.getElementById("username").value = "";
    }
}



// Question 23: Form Validation Function


function validateForm(email, password) {

    if (!email.includes("@")) {
        return "Invalid Email";
    }

    if (password.length < 8) {
        return "Password must be at least 8 characters";
    }

    return true;
}

console.log(validateForm("test@gmail.com", "password123"));
console.log(validateForm("testgmail.com", "password123"));
console.log(validateForm("test@gmail.com", "pass"));



// Question 24: Temperature Converter


function convertTemperature(temp, unit) {

    if (unit === "C") {
        return ((temp * 9) / 5 + 32).toFixed(1) + " F";
    }

    if (unit === "F") {
        return (((temp - 32) * 5) / 9).toFixed(1) + " C";
    }

    return "Invalid Unit";
}

console.log(convertTemperature(25, "C"));
console.log(convertTemperature(77, "F"));



// Question 25: Shopping Cart Array Operations


let cart = [];

function addItem(name, price) {
    cart.push({
        name: name,
        price: price
    });
}

function removeItem(name) {
    cart = cart.filter(item => item.name !== name);
}

function calculateTotal() {
    let total = 0;

    for (let i = 0; i < cart.length; i++) {
        total += cart[i].price;
    }

    return total;
}

function applyDiscount(percent) {
    let total = calculateTotal();
    return total - (total * percent / 100);
}

function listItems() {
    return cart.map(item => item.name);
}

// Testing

addItem("Laptop", 1000);
addItem("Mouse", 50);
addItem("Keyboard", 80);

console.log("Items:", listItems());
console.log("Total:", calculateTotal());
console.log("After 10% Discount:", applyDiscount(10));

removeItem("Mouse");

console.log("Updated Items:", listItems());
console.log("Updated Total:", calculateTotal());