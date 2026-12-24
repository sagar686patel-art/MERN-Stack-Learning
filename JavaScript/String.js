let str = "Hello, World!";
// Accessing characters in the string
console.log(str[0]); // Output: H
console.log(str.charAt(1)); // Output: e
console.log(str.charAt(6)); // Output: ,

let length = str.length;
console.log(length); // Output: 13

let str2 = new String("Hello, JavaScript!");
console.log(str2); // Output: [String: 'Hello, JavaScript!']

console.log(str2.toString()); // Output: Hello, JavaScript!
console.log(str2.valueOf()); // Output: Hello, JavaScript!
console.log(str2.toUpperCase()); // Output: HELLO, JAVASCRIPT!
console.log(str2.toLowerCase()); // Output: hello, javascript!

let str3 = "   Trim this string!   ";
console.log(str3.trim()); // Output: Trim this string!

//Advaced String Methods
let str4 = "JavaScript is awesome!";
console.log(str4.includes("awesome")); // Output: true
console.log(str4.startsWith("Java")); // Output: true
console.log(str4.endsWith("!")); // Output: true

console.log(str4.indexOf("is")); // Output: 11
console.log(str4.lastIndexOf("a")); // Output: 3

let str5 = "I love JavaScript";
console.log(str5.slice(7, 17)); // Output: JavaScript
console.log(str5.substring(7, 17)); // Output: JavaScript

let str6 = "I love JavaScript";
console.log(str6.replace("JavaScript", "Python")); // Output: I love Python

let str7 = "I love JavaScript";
let words = str7.split(" ");
console.log(words); // Output: [ 'I', 'love', 'JavaScript' ]

//Reverse Slice
let str8 = "I love JavaScript";
console.log(str8.slice(-10));
console.log(str8.slice(-10, -1));