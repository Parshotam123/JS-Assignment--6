// String Methods

// Chapters 21-25

// Q # 1
var firstName = prompt("Enter first name:");
var lastName = prompt("Enter Last name:");
var fullName = firstName + " " + lastName;
console.log(fullName);

// Q # 2
// var phoneModel = prompt("Enter Phone model:");
// console.log("My favourite model is: " + phoneModel);
// console.log(phoneModel.length);

var phoneModel = prompt("Enter Phone model:"); 

if (phoneModel === null || phoneModel === "") {
  console.log("No phone model entered.");
} else {
  console.log("My favourite model is: " + phoneModel);
  console.log("Length of input: " + phoneModel.length);
}

// Q # 3
var word = "Pakistani";
var index = word.indexOf("n");
document.write("String: " + word + "<br>");
document.write("Index of 'n': " + index + "<br><br>");

// Q # 4
var lafz = "Hello World";
var lastIndex = lafz.lastIndexOf("l"); // find last index of 'l'
document.write("String: " + lafz);
document.write("<br>" + "Last Index of 'l': " + lastIndex + "<br><br>");

// Q # 5
var word = "Pakistani";
var character = word.charAt(3); // find character at index 3
document.write("String: " + word + "<br>");
document.write("Character at 3rd Index: " + character + "<br><br>");

// Q # 6
var name1 = prompt("Enter your first name:");
var name2 = prompt("Enter your last name:");

// Join using concat()
var nameFull = name1.concat(" ", name1);

// Show result in browser
document.write("Hello, " + nameFull + "!" + "<br><br>");

// Q # 7
var city = "Hyderabad";
var newCity = city.replace("Hyder", "Islam"); // replace part of string

document.write("City: " + city + "<br>");
document.write("After Replacement: " + newCity + "<br><br>");

// Q # 8
var message = "Ali and Sami are best friends. They play cricket and football together.";

// Replace all "and" with "&"
var newMessage = message.replace(/and/g, "&");

document.write("Original Message: " + message);
document.write("After Replacement: " + newMessage + "<br><br>");

// Q # 9

var str = "472";        // string
var num = Number(str);  // convert string to number

document.write("Value: " + str + "<br>");
document.write("Type: " + typeof str + "<br><br>");

document.write("Value: " + num + "<br>");
document.write("Type: " + typeof num + "<br><br>");

// Q # 10
var userInput = prompt("Enter any text:");

// Convert to uppercase
var capitalText = userInput.toUpperCase();

// Show result in browser
document.write("User Input: " + userInput + "<br>");
document.write("In Capital Letters: " + capitalText + "<br><br>");

// Q # 11

// Q # 12
var num = 35.36;
var str = num.toString();
var result = str.replace('.', '');
document.write(result + "<br><br>");

// Q # 13
let username = prompt("Enter your username:");

while (true) {
    let isValid = true;

    for (let i = 0; i < username.length; i++) {
        let code = username.charCodeAt(i);
        if (code === 33 || code === 44 || code === 46 || code === 64) {
            isValid = false;
            break;
        }
    }

    if (isValid) {
        alert("Username is valid: " + username);
        break;
    }
    else {
        username = prompt("Invalid username! Please enter a username without [@ , . !]:" + "<br><br>");
    }
}

// Q # 14
// Array of bakery items
var A = ["cake", "apple pie", "cookie", "chips", "patties"];

var userInput = prompt("Welcome to ABC Bakery. What do you want to order?");
var lowerInput = userInput.toLowerCase();
var found = false;

for (var i = 0; i < A.length; i++) {
    if (A[i].toLowerCase() === lowerInput) {
        document.write(userInput + " is available at index " + i + " in our bakery.");
        found = true;
        break;
    }
}
// If not found
if (!found) {
    document.write("We are sorry. " + userInput + " is not available in our bakery." + "<br><br>");
}

// Q # 15
var password = prompt("Enter your password:");

var hasLetter = false;
var hasNumber = false;

for (var i = 0; i < password.length; i++) {
    var code = password.charCodeAt(i);

    if ((code >= 65 && code <= 90) || (code >= 97 && code <= 122)) {
        hasLetter = true;
    }
    else if (code >= 48 && code <= 57) {
        hasNumber = true;
    }
}

if (password.length < 6) {
    document.write("Password must be at least 6 characters long.");
}
else if (password.charCodeAt(0) >= 48 && password.charCodeAt(0) <= 57) {
    document.write("Password cannot begin with a number.");
}
else if (!(hasLetter && hasNumber)) {
    document.write("Password must contain both alphabets and numbers.");
}
else {
    document.write("Password is valid!" + "<br><br>");
}

// Q # 16
var university = "University of Karachi";

var arr = university.split("");

for (var i = 0; i < arr.length; i++) {
    document.write(arr[i] + "<br><br>");
}

// Q # 17
var userInput = prompt("Enter a string:");

var lastChar = userInput.slice(-1);

document.write("User Input: " + userInput + "<br>");
document.write("Last character: " + lastChar);

// Q # 18
var text = "The quick brown fox jumps over the lazy dog";

var lowerText = text.toLowerCase();

var words = lowerText.split(" ");

var count = 0;

for (var i = 0; i < words.length; i++) {
    if (words[i] === "the") {
        count++;
    }
}

document.write("Text: " + text + "<br>");
document.write("There are " + count + " occurrence(s) of the word 'the'.");