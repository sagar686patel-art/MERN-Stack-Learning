// Type Conversion in JavaScript
// String to Number Conversion
let str = "123";
let num = Number(str);
console.log(num); // Output: 123
console.log(typeof num); // Output: "number"

//String to Number Conversion with invalid string
let str2 = "123abc";
let num2 = Number(str2);
console.log(num2); // Output: NaN
console.log(typeof num2); // Output: "number"


// Null to Number Conversion
// Null is converted to 0 when using the Number() function
let str3 = null;
let num3 = Number(str3);
console.log(num3); // Output: 0
console.log(typeof num3); // Output: "number"

// undefined to Number Conversion
// undefined is converted to NaN when using the Number() function
let str4 = undefined;
let num4 = Number(str4);
console.log(num4); // Output: NaN
console.log(typeof num4); // Output: "number"

// Boolean to Number Conversion
// true is converted to 1 and false is converted to 0 when using the Number() function
let str5 = true;
let num5 = Number(str5);
console.log(num5); // Output: 1
console.log(typeof num5); // Output: "number"

let str6 = false;
let num6 = Number(str6);
console.log(num6); // Output: 0
console.log(typeof num6); // Output: "number"

// Number to Boolean Conversion
// Any non-zero number is converted to true and 0 is converted to false when using the Boolean() function
let num7 = 123;
let bool1 = Boolean(num7);
console.log(bool1); // Output: true
console.log(typeof bool1); // Output: "boolean"

let num8 = 0;
let bool2 = Boolean(num8);
console.log(bool2); // Output: false
console.log(typeof bool2); // Output: "boolean"


// String to Boolean Conversion
// Any non-empty string is converted to true and an empty string is converted to false when using the Boolean() function
let s1 = "Hello";
let b1 = Boolean(s1);
console.log(b1);

let s2 = "";
let b2 = Boolean(s2);
console.log(b2);

// Number to String Conversion
// Any number is converted to a string when using the String() function
let n1 = 123;
let s3 = String(n1);
console.log(s3); // Output: "123"
console.log(typeof s3); // Output: "string"

let n2 = 123.45;
let s4 = String(n2);
console.log(s4);

let n3 = 0;
let s5 = String(n3);
console.log(s5); // Output: "0"
console.log(typeof s5); // Output: "string"

