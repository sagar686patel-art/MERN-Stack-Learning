let a = 5;

console.log(typeof a); 
console.log(typeof(a + '')); // Output: "string"

// Output: "number"

/*
Some of the data types in JavaScript include:
1. Number: Represents numeric values, both integers and floating-point
2. String: Represents sequences of characters, enclosed in single or double quotes
3. Boolean: Represents true or false values
4. Undefined: Represents a variable that has been declared but not assigned a value
5. Null: Represents the intentional absence of any object value

*/

console.log(typeof null); // Output: "object"
console.log(typeof undefined); // Output: "undefined"


//Big Int

const bigIntValue = 1234567890123456789012345678901234567890n;
console.log(bigIntValue);
console.log(typeof bigIntValue); // Output: "bigint"