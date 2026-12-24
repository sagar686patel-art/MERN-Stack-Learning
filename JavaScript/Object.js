/*
  JavaScript Object Methods - Complete Learning File

  Run this file in Node.js:
  node Object.js

  An object is an unordered collection of key-value pairs. Objects store
  related data and behavior (functions called methods). Almost every value
  in JavaScript has an object-like behavior through boxing or inheritance,
  while the primitive data types are not objects themselves.

  Object property names are always strings or Symbols. Property values can
  be primitive values, objects, arrays, functions, or any other JavaScript
  value.
*/

console.log("=== 1. Creating objects ===");

// Object literal - the simplest and most common way to create an object.
const person = {
    firstName: "Sagar",
    lastName: "Sharma",
    age: 22,
    isStudent: true
};
console.log("Object literal:", person);

// Object.create(proto) creates an object with an explicit prototype.
// It does not copy properties from proto; inherited properties are found
// through the prototype chain.
const personPrototype = {
    greet() {
        return `Hello, I am ${this.firstName}`;
    }
};
const student = Object.create(personPrototype);
student.firstName = "Aman";
student.course = "MERN Stack";
console.log("Object.create():", student);
console.log("Inherited method:", student.greet());
console.log("Own course:", Object.hasOwn(student, "course"));

// Object.create(null) creates a dictionary-like object with no prototype.
// It has no inherited methods such as toString(), hasOwnProperty(), or valueOf().
const noPrototypeObject = Object.create(null);
noPrototypeObject.language = "JavaScript";
console.log("Null-prototype object:", noPrototypeObject);

// new Object(value) wraps primitive values or reuses existing objects.
// Using object literals is usually clearer.
const boxedNumber = new Object(25);
const anotherReference = boxedNumber;
console.log("new Object(25):", boxedNumber);
console.log("Is boxedNumber === anotherReference:", boxedNumber === anotherReference);

// A constructor function creates multiple objects of the same shape.
function Employee(name, salary) {
    this.name = name;
    this.salary = salary;
    this.getDetails = function () {
        return `${this.name}: ${this.salary}`;
    };
}

const employee1 = new Employee("Ravi", 50000);
const employee2 = new Employee("Priya", 65000);
console.log("Constructor objects:", employee1, employee2);

// A class is a modern, clearer syntax for constructor functions and methods.
class Product {
    constructor(name, price) {
        this.name = name;
        this.price = price;
    }

    getPriceWithTax() {
        return this.price * 1.18;
    }
}

const laptop = new Product("Laptop", 60000);
console.log("Class object:", laptop);
console.log("Class method:", laptop.getPriceWithTax());


console.log("\n=== 2. Accessing properties ===");

const mobile = {
    brand: "Samsung",
    model: "Galaxy",
    "launch year": 2025,
    "battery-life": 24
};

// Dot notation requires an identifier-like property name.
console.log("Dot notation:", mobile.brand);

// Bracket notation accepts any string and is required for invalid identifier names
// or property names stored in variables.
console.log("Bracket notation:", mobile["launch year"]);
const key = "model";
console.log("Dynamic key:", mobile[key]);

// Optional chaining (?.) safely accesses missing objects or properties.
const missingUser = null;
console.log("Optional chaining:", missingUser?.address?.city);

// A missing property is undefined, but the object itself may still exist.
console.log("Missing property:", mobile.color);


console.log("\n=== 3. Adding, updating, and deleting properties ===");

const settings = {
    theme: "light"
};

settings.language = "English";
settings["fontSize"] = 16;
settings.theme = "dark";
console.log("After adding and updating:", settings);

// delete removes an own property. It returns true for a successful deletion.
// It does not delete inherited properties or values referenced elsewhere.
console.log("Delete result:", delete settings.fontSize);
console.log("After deletion:", settings);

// Setting a property to undefined keeps the property in the object.
settings.backups = undefined;
console.log("Property exists after setting undefined:",
    Object.hasOwn(settings, "backups"));

// In strict JavaScript, delete can fail for non-configurable properties.
// The property created directly with an object literal is configurable.


console.log("\n=== 4. Property shorthand and computed property names ===");

const username = "Sagar";
const score = 95;

// Property shorthand uses the variable name as both key and value.
const result = {
    username,
    score
};
console.log("Property shorthand:", result);

// Computed property names are evaluated inside square brackets.
const fieldName = "email";
const profile = {
    [fieldName]: "sagar@example.com",
    [`${fieldName}Verified`]: true
};
console.log("Computed properties:", profile);


console.log("\n=== 5. Object methods ===");

const calculator = {
    a: 10,
    b: 5,

    add() {
        return this.a + this.b;
    },

    multiply: function () {
        return this.a * this.b;
    }
};

console.log("Object method add():", calculator.add());
console.log("Object method multiply():", calculator.multiply());

// this refers to the object used to call the method. Arrow functions do not
// create their own this; they use this from the surrounding lexical scope.
const detachedAdd = calculator.add;
try {
    console.log("Detached method result:", detachedAdd());
} catch (error) {
    console.log("Detached method lost object binding:", error.message);
}

// call() and apply() invoke a function immediately with a chosen this value.
console.log("call():", calculator.add.call(calculator));
console.log("apply():", calculator.multiply.apply(calculator));

const arrowExample = {
    value: 100,
    showNormal() {
        return this.value;
    },
    showArrow: () => 100
};
console.log("Normal method this:", arrowExample.showNormal());
console.log("Arrow method:", arrowExample.showArrow());

// bind() creates a function with a permanently specified this value.
const boundAdd = calculator.add.bind(calculator);
console.log("bound method:", boundAdd());


console.log("\n=== 6. Object.keys(), Object.values(), and Object.entries() ===");

const car = {
    brand: "Toyota",
    model: "Fortuner",
    year: 2024
};

// keys() returns an array containing enumerable own property names.
console.log("Object.keys():", Object.keys(car));

// values() returns an array containing enumerable own property values.
console.log("Object.values():", Object.values(car));

// entries() returns [key, value] pairs.
console.log("Object.entries():", Object.entries(car));

// Entries can be converted back to an object.
console.log("Object.fromEntries():",
    Object.fromEntries(Object.entries(car)));

// Iterating entries is useful for transforming object data.
const prices = { apple: 100, banana: 40, mango: 80 };
const discountedPrices = Object.fromEntries(
    Object.entries(prices).map(([fruit, price]) => [fruit, price * 0.9])
);
console.log("Transformed object:", discountedPrices);


console.log("\n=== 7. Object.hasOwn(), in, and property existence ===");

const permission = {
    read: true
};

// hasOwn() checks own properties and is the recommended modern choice.
console.log("Has own read:", Object.hasOwn(permission, "read"));
console.log("Has own write:", Object.hasOwn(permission, "write"));

// The in operator checks both own and inherited properties.
console.log("Own/in read:", "read" in permission);
console.log("Inherited/toString:", "toString" in permission);

// If an old browser requires the older syntax:
console.log("hasOwnProperty style:", permission.hasOwnProperty("read"));


console.log("\n=== 8. Spread syntax and object copying ===");

const baseUser = {
    name: "Sagar",
    address: {
        city: "Indore"
    }
};

// Spread copies enumerable own properties into a new top-level object.
const copiedUser = {
    ...baseUser,
    age: 22
};
console.log("Spread copy:", copiedUser);

// Object.assign() also copies enumerable own properties.
const assignedUser = Object.assign({}, baseUser, { active: true });
console.log("Object.assign():", assignedUser);

// Spreading or assigning is shallow: nested objects are shared.
copiedUser.address.city = "Mumbai";
console.log("Original after nested mutation:", baseUser);
console.log("Copied after nested mutation:", copiedUser);

// structuredClone() creates a deep clone for supported data types.
const deeplyClonedUser = structuredClone(baseUser);
deeplyClonedUser.address.city = "Pune";
console.log("Deep-cloned nested city:", deeplyClonedUser.address.city);
console.log("Original remains:", baseUser.address.city);

// JSON clone works only for JSON-safe data. It loses undefined, functions,
// Symbols, Dates become strings, and cannot handle circular structures.
const jsonClone = JSON.parse(JSON.stringify(baseUser));
jsonClone.address.city = "Jaipur";
console.log("JSON clone:", jsonClone);


console.log("\n=== 9. Object equality and references ===");

const objectA = { a: 1 };
const objectB = { a: 1 };
const objectC = objectA;

// Objects compare references, not property contents.
console.log("objectA === objectB:", objectA === objectB);
console.log("objectA === objectC:", objectA === objectC);

// There is no built-in general deep object equality method.
// JSON-based comparison should not be used for unordered or complex data
// because property order and special values can cause incorrect results.
const shallowEqual = (left, right) =>
    Object.keys(left).length === Object.keys(right).length &&
    Object.keys(left).every(key => Object.hasOwn(right, key) &&
        left[key] === right[key]);
console.log("Simple shallow equality:", shallowEqual(objectA, objectB));


console.log("\n=== 10. Object destructuring ===");

const book = {
    title: "JavaScript Guide",
    author: "Sagar",
    pages: 450,
    publisher: "Tech Books"
};

// Destructuring extracts values and creates separate variables.
const { title, author } = book;
console.log("Destructured title and author:", title, author);

// Rename and provide default values during destructuring.
const { title: bookTitle, category = "Programming" } = book;
console.log("Renamed title:", bookTitle);
console.log("Default category:", category);

// Nested destructuring extracts nested values.
const nestedBook = {
    title: "JavaScript Mastery",
    details: {
        isbn: "123456",
        price: 799
    }
};
const { details: { isbn, price } } = nestedBook;
console.log("Nested values:", isbn, price);


console.log("\n=== 11. Rest and spread in object operations ===");

const employee = {
    id: 101,
    name: "Neha",
    department: "Engineering",
    salary: 80000
};

// Rest collects the remaining properties in a new object.
const { id, department, ...otherEmployeeDetails } = employee;
console.log("Extracted id:", id);
console.log("Extracted department:", department);
console.log("Rest object:", otherEmployeeDetails);


console.log("\n=== 12. Object.freeze(), seal(), and preventExtensions() ===");

const frozen = Object.freeze({
    name: "Frozen",
    nested: { value: 1 }
});
// Frozen objects cannot add, delete, or change own properties.
// However, nested objects remain mutable because freeze() is shallow.
frozen.name = "Changed";
frozen.extra = true;
frozen.nested.value = 2;
console.log("Frozen object:", frozen);
console.log("Is frozen:", Object.isFrozen(frozen));

const sealed = Object.seal({ status: "active" });
// Sealed objects allow existing values to be changed but prevent additions
// and deletions.
sealed.status = "inactive";
sealed.extra = true;
console.log("Sealed object:", sealed);
console.log("Is sealed:", Object.isSealed(sealed));

const nonExtensible = Object.preventExtensions({ count: 1 });
nonExtensible.count = 2;
nonExtensible.extra = 3;
console.log("Non-extensible object:", nonExtensible);
console.log("Is extensible:",
    Object.isExtensible(nonExtensible));


console.log("\n=== 13. Descriptors and Object.defineProperty() ===");

const account = {};

// A property descriptor controls value, writability, enumerability,
// and configurability.
Object.defineProperty(account, "accountNumber", {
    value: "AC-1001",
    writable: false,
    enumerable: true,
    configurable: false
});

account.accountNumber = "CHANGED";
console.log("Non-writable account number:", account.accountNumber);
console.log("Descriptor:",
    Object.getOwnPropertyDescriptor(account, "accountNumber"));

// Multiple properties can be added or modified with defineProperties().
const secureData = {};
Object.defineProperties(secureData, {
    id: {
        value: 1,
        enumerable: true,
        writable: true,
        configurable: true
    },
    secret: {
        value: "hidden",
        enumerable: false,
        writable: false,
        configurable: false
    }
});
console.log("secureData visible keys:", Object.keys(secureData));
console.log("Can access secret directly:", secureData.secret);

// getOwnPropertyDescriptors() returns all own-property descriptors.
console.log("All secureData descriptors:",
    Object.getOwnPropertyDescriptors(secureData));


console.log("\n=== 14. Getters and setters ===");

const rectangle = {
    width: 10,
    height: 5,

    // Getter: read without parentheses.
    get area() {
        return this.width * this.height;
    },

    // Setter: runs when the property is assigned.
    set dimensions([width, height]) {
        this.width = width;
        this.height = height;
    }
};

console.log("Getter area:", rectangle.area);
rectangle.dimensions = [12, 4];
console.log("After setter:", rectangle.width, rectangle.height, rectangle.area);


console.log("\n=== 15. Symbols as property keys ===");

const uniqueKey = Symbol("id");

const symbolObject = {
    name: "Symbol example",
    [uniqueKey]: 123
};

console.log("Symbol property:", symbolObject[uniqueKey]);
console.log("Object.keys() ignores Symbols:", Object.keys(symbolObject));
console.log("Object.getOwnPropertySymbols():",
    Object.getOwnPropertySymbols(symbolObject));

// Symbols are useful for internal or collision-resistant property names.
// Reflect.ownKeys() returns both string and Symbol own keys.
console.log("Reflect.ownKeys():", Reflect.ownKeys(symbolObject));


console.log("\n=== 16. Prototypes and inheritance ===");

const parent = {
    species: "Human",
    introduce() {
        return `I am ${this.name}`;
    }
};

const child = Object.create(parent);
child.name = "Sagar";

console.log("Own properties:", Object.keys(child));
console.log("Inherited species:", child.species);
console.log("Inherited method:", child.introduce());
console.log("Prototype:", Object.getPrototypeOf(child) === parent);

// Object.setPrototypeOf() changes the prototype of an existing object.
Object.setPrototypeOf(child, {
    species: "Programmer",
    introduce() {
        return `Hello, I am ${this.name}`;
    }
});
console.log("Updated inherited species:", child.species);
console.log("Updated inherited method:", child.introduce());

// For most code, class inheritance is easier to read than setPrototypeOf().
class Animal {
    constructor(name) {
        this.name = name;
    }

    speak() {
        return `${this.name} makes a sound`;
    }
}

class Dog extends Animal {
    speak() {
        return `${this.name} barks`;
    }
}

const dog = new Dog("Tommy");
console.log("Class inheritance:", dog.speak());
console.log("dog instanceof Dog:", dog instanceof Dog);
console.log("dog instanceof Animal:", dog instanceof Animal);

// hasOwnProperty() is less modern and can fail if an object shadows that name.
console.log("Own name:", Object.hasOwn(dog, "name"));


console.log("\n=== 17. Property enumeration ===");

const enumExample = {
    visible: "yes",
    hiddenByDescriptor: "no"
};

Object.defineProperty(enumExample, "hiddenByDescriptor", {
    enumerable: false
});

console.log("Object.keys():", Object.keys(enumExample));
console.log("for...in loops include inherited enumerable properties:");
for (const key in enumExample) {
    console.log(key, "=", enumExample[key]);
}

// for...in should usually be restricted to own properties.
for (const key in enumExample) {
    if (Object.hasOwn(enumExample, key)) {
        console.log("Own for...in:", key);
    }
}


console.log("\n=== 18. Reflect operations ===");

const target = { value: 10 };

// Reflect provides functions corresponding to object operations.
console.log("Reflect.has():", Reflect.has(target, "value"));
console.log("Reflect.get():", Reflect.get(target, "value"));
console.log("Reflect.set():", Reflect.set(target, "value", 20));
console.log("After Reflect.set():", target);
console.log("Reflect.ownKeys():", Reflect.ownKeys(target));
console.log("Reflect.deleteProperty():", Reflect.deleteProperty(target, "value"));
console.log("After Reflect.deleteProperty():", target);


console.log("\n=== 19. Object conversion and JSON ===");

const jsonExample = {
    name: "Sagar",
    age: 22,
    skills: ["JavaScript", "React"],
    active: true,
    address: undefined,
    createdAt: new Date("2025-01-01")
};

// JSON.stringify() converts an object to a JSON string.
const jsonText = JSON.stringify(jsonExample, null, 2);
console.log("JSON.stringify():\n" + jsonText);

// JSON.stringify replacer array selects only named properties.
console.log("Selected JSON:",
    JSON.stringify(jsonExample, ["name", "age", "skills"]));

// JSON.stringify replacer function can transform values.
console.log("Transformed JSON:",
    JSON.stringify(jsonExample, (key, value) =>
        typeof value === "string" ? value.toUpperCase() : value
    ));

// JSON.parse() converts JSON text back into an object.
const parsedJson = JSON.parse(jsonText);
console.log("JSON.parse():", parsedJson);
console.log("Date is converted to a string:", typeof parsedJson.createdAt);


console.log("\n=== 20. Object and primitive conversion ===");

const customObject = {
    amount: 25,
    toString() {
        return `Amount:${this.amount}`;
    },
    valueOf() {
        return this.amount;
    }
};

// valueOf() returns a primitive for numeric operations.
console.log("Object + 5:", customObject + 5);

// String() uses a string conversion hint and commonly calls toString().
console.log("String(customObject):", String(customObject));

// toLocaleString() formats locale-sensitive values.
const invoice = { amount: 125000 };
invoice.toLocaleString = function () {
    return this.amount.toLocaleString("en-IN", {
        style: "currency",
        currency: "INR"
    });
};
console.log("toLocaleString():", invoice.toLocaleString());


console.log("\n=== 21. Object constructor methods ===");

console.log("Object():", Object("text"));
console.log("Object.assign():", Object.assign({ a: 1 }, { b: 2 }));
console.log("Object.getPrototypeOf():",
    Object.getPrototypeOf(employee));
console.log("Object.getOwnPropertyNames():",
    Object.getOwnPropertyNames(employee));
console.log("Object.getOwnPropertySymbols():",
    Object.getOwnPropertySymbols(employee));
console.log("Object.fromEntries():",
    Object.fromEntries([["a", 1], ["b", 2]]));


console.log("\n=== 22. Useful object patterns ===");

// Option objects make function calls more readable.
function createUser({ name, role = "student", active = true }) {
    return { name, role, active };
}

console.log("Option-object pattern:",
    createUser({ name: "Sagar", role: "developer" }));

// Dictionary pattern: a null-prototype object prevents key collisions.
const counts = Object.create(null);
const words = ["js", "react", "js", "node", "react", "js"];

for (const word of words) {
    counts[word] = (counts[word] || 0) + 1;
}
console.log("Word counts:", counts);
console.log("js count:", counts.js);

// Merge objects. Later properties overwrite earlier properties.
const defaults = { theme: "light", fontSize: 14, sidebar: true };
const preferences = { theme: "dark", compact: true };
const mergedPreferences = { ...defaults, ...preferences };
console.log("Merged preferences:", mergedPreferences);

// Remove a property immutably with destructuring.
const privateUser = { id: 1, name: "Aman", password: "secret" };
const { password, ...safePublicUser } = privateUser;
console.log("Safe public object:", safePublicUser);

// State update with a nested spread copy.
const appState = {
    user: {
        name: "Sagar",
        age: 22
    },
    loading: false
};
const updatedAppState = {
    ...appState,
    user: {
        ...appState.user,
        age: 23
    }
};
console.log("Nested immutable update:", updatedAppState);
console.log("Original state remains:", appState);

// Map can be used when keys are not strings or property names are inconvenient.
const map = new Map();
map.set("name", "Sagar");
map.set(1, "number key");
map.set({ id: 1 }, "object key");
console.log("Map size:", map.size);
console.log("Map get('name'):", map.get("name"));
console.log("Map keys:", [...map.keys()]);
console.log("Map entries:", [...map.entries()]);


console.log("\n=== 23. Common mistakes and important rules ===");

console.log(
    "1. Use === for normal primitive comparisons, but remember objects compare by reference."
);
console.log(
    "2. Spread/Object.assign/JSON cloning are not always deep clones."
);
console.log(
    "3. Object.freeze() and Object.seal() are shallow protections."
);
console.log(
    "4. delete is for object properties, not variables or array elements."
);
console.log(
    "5. Object.keys()/values()/entries() work on enumerable own string properties."
);
console.log(
    "6. Reflect.ownKeys() is needed to include all own string and Symbol properties."
);
console.log(
    "7. Arrow functions should not be used as object methods when they need this."
);
console.log(
    "8. Avoid mutating nested objects unexpectedly: copy the object levels you change."
);

console.log("\nAll JavaScript object examples completed.");