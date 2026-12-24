/*
  JavaScript `this` and Arrow Functions - Complete Tutorial

  Run this file with Node.js:
  node JavaScript/THIS_and_Arrow_function.js

  This tutorial uses small, runnable examples. Read the comments first,
  then compare them with the values printed by each example.

  Important:
  - `this` is usually determined by how a function is called, not where it
    was written.
  - Arrow functions are different: they capture `this` from their
    surrounding (lexical) scope.
*/

"use strict";


console.log("=== 1. What does `this` mean? ===");

// `this` is a value available inside a function. Its value depends on the
// call form. The same ordinary function can have different `this` values
// when called in different ways.
function showThis() {
    return this;
}

console.log("Strict-mode plain function call:", showThis());
// In strict mode, a plain function call has `this === undefined`.
// In a non-strict script, a plain function call may substitute the global
// object instead. ES modules are always strict mode.

// Top-level `this` differs between script environments. In Node.js CommonJS
// it is the module's exports object; in an ES module it is undefined; in a
// classic browser script it is generally the global object. Avoid relying
// on top-level `this` in portable code.


console.log("\n=== 2. `this` in an object method ===");

const person = {
    name: "Sagar",
    role: "Student",

    describe() {
        // A method call like person.describe() makes the object before the
        // dot (person) the receiver, so `this` refers to person.
        return `${this.name} is a ${this.role}`;
    }
};

console.log("Object method:", person.describe());

// The method is still an ordinary function. Saving it by itself removes
// the object receiver; calling it as a plain function gives undefined here.
const detachedDescribe = person.describe;
try {
    console.log("Detached method:", detachedDescribe());
} catch (error) {
    // This TypeError is intentional: the detached call has undefined `this`.
    console.log("Detached method error (expected):", error.message);
}

// The last property in a call expression supplies the receiver:
const team = {
    name: "Team",
    describe: person.describe
};
console.log("Same method, different receiver:", team.describe());

// A method's `this` is not permanently tied to the object where the method
// was originally defined. It follows the call site.


console.log("\n=== 3. Explicitly setting `this`: call, apply, and bind ===");

function introduce(greeting, punctuation) {
    return `${greeting}, I'm ${this.name}${punctuation}`;
}

const guest = { name: "Aman" };

// call() invokes immediately, passing `this` first and arguments separately.
console.log("call():", introduce.call(guest, "Hello", "!"));

// apply() is like call(), but takes the function arguments in an array.
console.log("apply():", introduce.apply(guest, ["Hi", "."]));

// bind() does not invoke immediately. It returns a new function with a
// permanently bound `this`; optional leading arguments are pre-filled.
const greetAman = introduce.bind(guest, "Welcome");
console.log("bind():", greetAman("!"));

// A bound function cannot have its `this` replaced by call() or apply().
console.log("Bound this stays Aman:",
    greetAman.call({ name: "Someone else" }, "?"));


console.log("\n=== 4. `this` with constructors and classes ===");

function User(name) {
    // When called with `new`, `this` refers to the newly created object.
    this.name = name;
}

User.prototype.sayHello = function () {
    return `Hello, ${this.name}`;
};

const user = new User("Neha");
console.log("Constructor:", user.sayHello());

class Account {
    constructor(owner) {
        // A class constructor is called with `new`; `this` is the instance.
        this.owner = owner;
    }

    summary() {
        // Class methods use the receiver of the method call, just like
        // ordinary object methods. Class bodies run in strict mode.
        return `Account owner: ${this.owner}`;
    }
}

const account = new Account("Ravi");
console.log("Class method:", account.summary());

// Arrow functions are not constructors: they cannot be called with `new`
// and do not have their own prototype. Use a class or regular function when
// you need to create instances.


console.log("\n=== 5. Arrow-function syntax ===");

// No parameters: parentheses are required.
const getGreeting = () => "Hello";

// One parameter: parentheses are optional (but still allowed).
const makeUppercase = text => text.toUpperCase();

// Multiple parameters: parentheses are required.
const multiply = (left, right) => left * right;

console.log("No parameters:", getGreeting());
console.log("One parameter:", makeUppercase("javascript"));
console.log("Multiple parameters:", multiply(6, 7));

// An expression body implicitly returns its expression's value.
const square = number => number * number;
console.log("Implicit return:", square(5));

// A block body does not implicitly return. Use an explicit return statement.
const describeNumber = number => {
    if (number > 0) {
        return "positive";
    }

    if (number < 0) {
        return "negative";
    }

    return "zero";
};
console.log("Block body:", describeNumber(-3));

// To implicitly return an object literal, wrap it in parentheses.
const createPoint = (x, y) => ({ x, y });
console.log("Returning an object:", createPoint(3, 4));

// Without the parentheses, braces are interpreted as a function body:
// const brokenPoint = (x, y) => { x, y }; // returns undefined


console.log("\n=== 6. Arrow functions capture lexical `this` ===");

const instructor = {
    name: "Priya",

    // A regular method receives `this` from its method call.
    makeGreeter() {
        // This arrow is created inside makeGreeter, so it captures the
        // method's `this` (the instructor object in this call).
        return () => `Hello from ${this.name}`;
    }
};

const greeter = instructor.makeGreeter();
console.log("Arrow callback remembers its outer this:", greeter());

// Trying to assign a different receiver to an arrow does not change its
// lexical `this`. call/apply/bind cannot rebind an arrow's `this`.
console.log("Arrow ignores call() receiver:",
    greeter.call({ name: "A different person" }));

// The surrounding function call matters: makeGreeter() itself is an
// ordinary method, so it must be invoked with the intended receiver.
const makeGreeter = instructor.makeGreeter;
console.log("Detached method with explicit receiver:",
    makeGreeter.call(instructor)());

// Here call() sets `this` for the regular method. The arrow created inside
// then captures that explicitly supplied value.
const anotherGreeter = makeGreeter.call({ name: "Mina" });
console.log("Arrow captures the outer method's explicit this:",
    anotherGreeter());


console.log("\n=== 7. A common callback problem solved by arrows ===");

const counter = {
    value: 0,

    // The regular method is invoked as counter.incrementLater(), therefore
    // its `this` is counter.
    incrementLater() {
        // The arrow callback captures the method's `this`, even when the
        // callback is invoked later by forEach().
        [1, 2, 3].forEach(() => {
            this.value += 1;
        });
        return this.value;
    }
};

console.log("Counter after arrow callbacks:", counter.incrementLater());

// A nested ordinary function gets `this` from its own call site instead.
// In strict mode, this plain call has undefined `this` and would throw:
//
// const brokenCounter = {
//     value: 0,
//     incrementLater() {
//         [1].forEach(function () {
//             this.value += 1; // TypeError: this is undefined
//         });
//     }
// };
//
// Common fixes:
// 1. Use an arrow when lexical `this` is intended.
// 2. Pass an explicit thisArg to APIs that support it (forEach, map, etc.).
// 3. Bind a regular callback: callback.bind(this).


console.log("\n=== 8. Arrow functions have no own `this` or `arguments` ===");

function regularFunction() {
    // Ordinary functions have their own `arguments` object.
    return {
        firstArgument: arguments[0],
        arrowArgument: (() => arguments[0])()
    };
}

console.log("Arrow sees enclosing arguments:",
    regularFunction("first", "second"));

// Arrow functions do not define their own `arguments`; they look outward
// for one. Prefer rest parameters when collecting arguments:
const collectValues = (...values) => values;
console.log("Rest parameters:", collectValues("a", "b", "c"));

// An arrow written at the top level does not magically get an object `this`.
// Its `this` is inherited from its surrounding top-level environment.


console.log("\n=== 9. Arrow functions as object methods ===");

const vehicle = {
    brand: "Nova",

    // Correct: method syntax gives the call receiver as `this`.
    getBrand() {
        return this.brand;
    },

    // Usually incorrect for an object method: this arrow captures `this`
    // from the surrounding scope, not from vehicle.getBrandArrow().
    getBrandArrow: () => this.brand
};

console.log("Regular object method:", vehicle.getBrand());
console.log("Arrow object property:", vehicle.getBrandArrow());

// Use arrows for callbacks and functions that need a surrounding `this`.
// Use method syntax (or a regular function) for methods that should use the
// object on which they are called.


console.log("\n=== 10. `this` in event handlers (browser concept) ===");

// In many browser DOM event listeners, a regular function's `this` refers
// to the element receiving the event (similar to event.currentTarget).
// An arrow listener does not receive that element as its own `this`; it
// keeps the surrounding `this` instead. Use event.currentTarget when you
// want the element explicitly.
//
// Example for a browser page (not run in Node.js):
// button.addEventListener("click", function (event) {
//     console.log(this === event.currentTarget); // usually true
// });
//
// button.addEventListener("click", event => {
//     console.log(event.currentTarget); // explicit and clear
// });


console.log("\n=== 11. Choosing between a regular function and an arrow ===");

/*
  Prefer an arrow when:
  - You need a concise callback, such as map(), filter(), or a Promise handler.
  - You want a nested callback to inherit `this` from the surrounding method.
  - You want a short function expression with lexical `this`.

  Prefer a regular function or method when:
  - The function is an object method whose `this` should be the call receiver.
  - You need its own `arguments` object (though rest parameters are often better).
  - It must be used as a constructor.
  - An API intentionally supplies `this` to a callback (for example, some
    event-handler patterns).

  Quick checklist for debugging `this`:
  1. Is this an arrow? Find the surrounding scope where it was created.
  2. Otherwise, how was the function called: with new, as object.method(),
     through call/apply/bind, or as a plain function?
  3. Is the code in strict mode or an ES module?
  4. Is a callback being detached and called later?
*/

console.log("\nTutorial complete.");