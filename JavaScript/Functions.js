/*
  JavaScript Functions - Complete Learning File

  Run this file in Node.js:
  node Functions.js

  A function is a reusable block of code. It can accept input values called
  parameters, perform work, and optionally return an output using return.

  Functions are first-class values in JavaScript:
  1. They can be stored in variables.
  2. They can be passed to other functions.
  3. They can be returned from other functions.
  4. They can have properties and methods.
*/

console.log("=== 1. Function declarations ===");

// A function declaration starts with the function keyword.
// It is hoisted, so it can be called before the declaration in the source.
console.log("Declaration called before its source line:",
    add(10, 5));

function add(a, b) {
    return a + b;
}

console.log("add(10, 5):", add(10, 5));

// A function with no return statement implicitly returns undefined.
function showMessage() {
    console.log("No value is returned by this function.");
}

console.log("showMessage() return value:", showMessage());


console.log("\n=== 2. Function expressions ===");

// A function expression is created as a value and stored in a variable.
const subtract = function (a, b) {
    return a - b;
};

console.log("subtract(10, 5):", subtract(10, 5));

// This is a named function expression.
// The name factorialExpression is available inside the function itself,
// even though it is not a variable in the surrounding scope.
const factorialExpression = function factorial(n) {
    if (n <= 1) {
        return 1;
    }

    return n * factorial(n - 1);
};

console.log("Named function expression:", factorialExpression(5));


console.log("\n=== 3. Parameters and arguments ===");

// Parameters are variable names declared in the function definition.
// Arguments are the actual values supplied when the function is called.
function describePerson(name, age) {
    return `${name} is ${age} years old`;
}

console.log(describePerson("Sagar", 22));

// Missing arguments become undefined.
console.log("Missing argument:", describePerson("Aman"));

// Extra arguments are ignored by named parameters unless accessed elsewhere.
console.log("Extra arguments:", describePerson("Ravi", 25, "Engineer"));

// JavaScript is not strongly typed, so parameters may receive any data type.
console.log("Mixed values:", add("Hello ", "World"));


console.log("\n=== 4. Default parameters ===");

// A default value is used only when an argument is undefined.
function createProfile(name, role = "Student", active = true) {
    return { name, role, active };
}

console.log("Default role:", createProfile("Neha"));
console.log("Explicit role:", createProfile("Arjun", "Developer"));
console.log("Null is not replaced:", createProfile("Kiran", null));

// Earlier parameters can be used to calculate later defaults.
function calculateBill(price, tax = price * 0.18) {
    return price + tax;
}

console.log("Default tax:", calculateBill(100));


console.log("\n=== 5. Rest parameters ===");

// A rest parameter collects all remaining arguments into an array.
function sumAll(...numbers) {
    return numbers.reduce((total, number) => total + number, 0);
}

console.log("sumAll():", sumAll());
console.log("sumAll(10, 20, 30):", sumAll(10, 20, 30));

// Rest parameters must be the last parameter.
function makeList(title, ...items) {
    return `${title}: ${items.join(", ")}`;
}

console.log(makeList("Languages", "JavaScript", "Python", "Java"));


console.log("\n=== 6. The arguments object ===");

// Ordinary (non-arrow) functions have an arguments object.
// It is array-like: it has length and numeric indexes, but it lacks array
// methods such as map(), filter(), and reduce().
function oldStyleSum() {
    let total = 0;

    for (let i = 0; i < arguments.length; i++) {
        total += arguments[i];
    }

    return total;
}

console.log("arguments object:", oldStyleSum(5, 10, 15));

// Convert arguments to a real array when array methods are needed.
function oldStyleDouble() {
    return Array.from(arguments).map(number => number * 2);
}

console.log("Array.from(arguments):", oldStyleDouble(1, 2, 3));


console.log("\n=== 7. Arrow functions ===");

// Arrow functions provide a shorter syntax.
const multiply = (a, b) => a * b;
console.log("Two-parameter arrow:", multiply(4, 5));

// One parameter does not require parentheses.
const square = number => number * number;
console.log("One-parameter arrow:", square(6));

// No parameters require empty parentheses.
const getRandomNumber = () => Math.floor(Math.random() * 10);
console.log("No-parameter arrow:", getRandomNumber());

// Braces create a block body. A block body requires an explicit return.
const getGrade = marks => {
    if (marks >= 90) return "A";
    if (marks >= 75) return "B";
    if (marks >= 60) return "C";
    return "F";
};

console.log("Arrow block body:", getGrade(82));

// Arrow functions do not have their own this or arguments.
const arrowObject = {
    value: 10,
    // This arrow uses the this of the surrounding lexical scope.
    arrowMethod: () => 10,
    // This regular method uses the object as this.
    regularMethod() {
        return this.value;
    }
};

console.log("Regular method this:", arrowObject.regularMethod());
console.log("Arrow method:", arrowObject.arrowMethod());


console.log("\n=== 8. Return values ===");

// return immediately exits a function and sends back a value.
function findPositiveRoot(number) {
    if (number < 0) {
        return "Negative numbers are not allowed";
    }

    return Math.sqrt(number);
}

console.log("Positive root:", findPositiveRoot(64));
console.log("Invalid root:", findPositiveRoot(-9));

// A function can return multiple values using an array or object.
function divideWithRemainder(dividend, divisor) {
    return {
        quotient: Math.floor(dividend / divisor),
        remainder: dividend % divisor
    };
}

console.log("Object return:", divideWithRemainder(17, 5));


console.log("\n=== 9. Function scope and block scope ===");

// Variables declared inside a function are local to that function.
function scopeExample() {
    let localVariable = "I exist only inside scopeExample";
    console.log("Inside function:", localVariable);
}

scopeExample();

// This next line would cause a ReferenceError:
// console.log(localVariable);

let outerValue = "Global or outer value";

function scopeAccessExample() {
    // Inner scopes can read variables from outer scopes.
    console.log("Inner scope reads:", outerValue);
}

scopeAccessExample();

// let and const are block scoped. var is function scoped.
{
    let blockOnly = "Block value";
    console.log("Inside block:", blockOnly);
}

// This next line would cause a ReferenceError:
// console.log(blockOnly);


console.log("\n=== 10. Closures ===");

// A closure is a function that remembers variables from the scope where
// it was created, even after that outer function has finished running.
function createCounter(initialValue = 0) {
    let count = initialValue;

    return function () {
        count += 1;
        return count;
    };
}

const counter1 = createCounter();
const counter2 = createCounter(100);

console.log("Counter 1:", counter1(), counter1());
console.log("Counter 2:", counter2(), counter2());
console.log("Counters have separate state:",
    counter1(), counter2());

// A closure can expose controlled operations without exposing the variable.
function createBankAccount(initialBalance) {
    let balance = initialBalance;

    return {
        deposit(amount) {
            balance += amount;
            return balance;
        },

        withdraw(amount) {
            if (amount > balance) {
                return "Insufficient balance";
            }

            balance -= amount;
            return balance;
        },

        getBalance() {
            return balance;
        }
    };
}

const account = createBankAccount(1000);
account.deposit(500);
console.log("Withdraw:", account.withdraw(300));
console.log("Final balance:", account.getBalance());


console.log("\n=== 11. Higher-order functions ===");

// A higher-order function accepts a function or returns a function.
function repeat(times, action) {
    for (let i = 1; i <= times; i++) {
        action(i);
    }
}

repeat(3, index => console.log(`Repeat action ${index}`));

// Returning a function is useful for creating customized functions.
function createMultiplier(multiplier) {
    return function (number) {
        return number * multiplier;
    };
}

const double = createMultiplier(2);
const triple = createMultiplier(3);
console.log("Double 8:", double(8));
console.log("Triple 8:", triple(8));


console.log("\n=== 12. Callbacks ===");

// A callback is a function passed into another function.
// It is commonly used for processing, events, timers, and asynchronous work.
function processNumber(number, callback) {
    return callback(number);
}

console.log("Callback result:",
    processNumber(5, value => value * value));

const students = ["Sagar", "Aman", "Neha"];
students.forEach((name, index) =>
    console.log(`Student ${index + 1}: ${name}`));


console.log("\n=== 13. Pure and impure functions ===");

// A pure function returns the same output for the same input and does not
// modify external state or perform observable side effects.
function pureMultiply(a, b) {
    return a * b;
}

console.log("Pure function:", pureMultiply(3, 4));

// Impure functions may depend on or change external state.
let impureCounter = 0;

function impureIncrement() {
    impureCounter += 1;
    return impureCounter;
}

console.log("Impure function:", impureIncrement());


console.log("\n=== 14. Recursion ===");

// A recursive function calls itself.
// It must have a base case to stop the recursion.
function recursiveSum(n) {
    if (n === 1) {
        return 1;
    }

    return n + recursiveSum(n - 1);
}

console.log("recursiveSum(5):", recursiveSum(5));

function countDown(number) {
    if (number <= 0) {
        console.log("Done");
        return;
    }

    console.log(number);
    countDown(number - 1);
}

countDown(3);


console.log("\n=== 15. IIFE: immediately invoked function expression ===");

// An IIFE runs immediately and keeps its variables in an isolated scope.
(function () {
    const secret = "I am private";
    console.log("IIFE result:", secret);
})();

// The arrow-function form is also common.
(() => {
    console.log("Arrow IIFE executed");
})();


console.log("\n=== 16. this and function binding ===");

const employee = {
    name: "Sagar",
    role: "Developer",

    showDetails() {
        // In a normal method call, this refers to employee.
        return `${this.name} is a ${this.role}`;
    }
};

console.log("Method call:", employee.showDetails());

// Assigning a method without the object changes how this is bound.
const detachedMethod = employee.showDetails;

// In Node.js modules, this may be undefined in strict mode.
// The function is not shown as employee here, so do not rely on detachedMethod.

// call() invokes immediately and accepts arguments separately.
function introduce(greeting, punctuation) {
    return `${greeting}, I am ${this.name}${punctuation}`;
}

console.log("call():",
    introduce.call({ name: "Aman" }, "Hello", "!"));

// apply() invokes immediately and accepts arguments as an array.
console.log("apply():",
    introduce.apply({ name: "Neha" }, ["Hi", "."]));

// bind() creates a new function with this fixed to the supplied object.
const introduceSagar = introduce.bind(employee);
console.log("bind():", introduceSagar("Welcome", "!"));


console.log("\n=== 17. Function properties and constructor ===");

// The name property contains the function's name.
console.log("add.name:", add.name);

// The length property contains the number of declared parameters.
console.log("describePerson.length:", describePerson.length);

// A constructor function creates objects when called with new.
function User(name, isAdmin = false) {
    this.name = name;
    this.isAdmin = isAdmin;
}

User.prototype.getLabel = function () {
    return this.isAdmin ? `Admin: ${this.name}` : `User: ${this.name}`;
};

const firstUser = new User("Ravi", true);
const secondUser = new User("Kiran");
console.log(firstUser.getLabel());
console.log(secondUser.getLabel());

// Modern classes use a clearer syntax but compile to constructor functions
// and prototypes under the hood in older environments.
class Student {
    constructor(name, course) {
        this.name = name;
        this.course = course;
    }

    study() {
        return `${this.name} is learning ${this.course}`;
    }
}

const newStudent = new Student("Priya", "MERN Stack");
console.log("Class method:", newStudent.study());


console.log("\n=== 18. Currying ===");

// Currying transforms a function of multiple arguments into nested functions.
function curriedAdd(a) {
    return function (b) {
        return function (c) {
            return a + b + c;
        };
    };
}

console.log("Curried add:", curriedAdd(10)(20)(30));

const curriedMultiply = a => b => a * b;
const doubleCurried = curriedMultiply(2);
console.log("Curried reusable function:", doubleCurried(7));


console.log("\n=== 19. Memoization ===");

// Memoization caches calculated results for repeated inputs.
function createMemoizedFibonacci() {
    const cache = new Map();

    return function fibonacci(n) {
        if (n <= 1) {
            return n;
        }

        if (cache.has(n)) {
            return cache.get(n);
        }

        const result = fibonacci(n - 1) + fibonacci(n - 2);
        cache.set(n, result);
        return result;
    };
}

const memoizedFibonacci = createMemoizedFibonacci();
console.log("Memoized Fibonacci(10):", memoizedFibonacci(10));
console.log("Memoized Fibonacci(20):", memoizedFibonacci(20));


console.log("\n=== 20. Function composition ===");

// Composition sends the result of one function into the next.
const addTen = value => value + 10;
const squareValue = value => value * value;
const subtractFive = value => value - 5;

const composed = value =>
    subtractFive(squareValue(addTen(value)));

console.log("Composed result:", composed(5));


console.log("\n=== 21. Generator functions ===");

// A generator function returns a Generator when called.
// Execution pauses at yield and resumes at the next next() call.
function* numberGenerator(start, end) {
    for (let number = start; number <= end; number++) {
        yield number;
    }
}

const numbers = numberGenerator(1, 3);
console.log("Generator next:", numbers.next());
console.log("Generator next:", numbers.next());
console.log("Generator next:", numbers.next());
console.log("Generator complete:", numbers.next());

console.log("Generator spread:",
    [...numberGenerator(5, 8)]);


console.log("\n=== 22. Async functions and Promises ===");

// An async function always returns a Promise.
async function getDelayedValue(value, delay = 100) {
    await new Promise(resolve => setTimeout(resolve, delay));
    return value;
}

// await pauses inside an async function until a Promise settles.
async function runAsyncExamples() {
    const result = await getDelayedValue("Async result");
    console.log("Await result:", result);

    // Promise.all() waits for every Promise and resolves with an array.
    const allResults = await Promise.all([
        getDelayedValue("One", 50),
        getDelayedValue("Two", 30),
        getDelayedValue("Three", 10)
    ]);

    console.log("Promise.all():", allResults);

    // Errors in async functions should be handled with try/catch.
    try {
        await Promise.reject(new Error("Example async error"));
    } catch (error) {
        console.log("Caught async error:", error.message);
    }
}

// Calling an async function starts the Promise workflow.
runAsyncExamples();


console.log("\n=== 23. Optional chaining in function calls ===");

const optionalApi = {
    users: {
        getName() {
            return "Sagar";
        }
    }
};

// ?.() calls a method only when it exists.
console.log("Optional function call:",
    optionalApi.users?.getName?.());
console.log("Missing optional method:",
    optionalApi.admins?.getName?.());


console.log("\n=== 24. Destructuring function parameters ===");

// Parameter destructuring extracts object properties directly.
function printCourse({ name, duration, level = "Beginner" }) {
    console.log(`${name} (${duration} hours) - ${level}`);
}

printCourse({
    name: "JavaScript",
    duration: 40,
    level: "Intermediate"
});

// Array destructuring can extract values in parameter lists.
function firstTwo([first, second]) {
    return [first, second];
}

console.log("Array parameter destructuring:",
    firstTwo(["HTML", "CSS", "JavaScript"]));


console.log("\n=== 25. Best practices summary ===");
/*
  1. Give functions a single, clear responsibility.
  2. Prefer const for function expressions unless reassignment is required.
  3. Use default parameters instead of manual undefined checks.
  4. Use rest parameters instead of the arguments object in modern code.
  5. Use arrow functions for short callbacks and regular functions for
     object methods or dynamic this behavior.
  6. Avoid mutating external state unless a function is clearly designed
     for that purpose.
  7. Handle async errors with try/catch or Promise catch().
  8. Use recursive functions carefully and always define a base case.
  9. Keep closures focused because they retain variables and memory.
 10. Return early to make invalid and edge cases easier to understand.
*/