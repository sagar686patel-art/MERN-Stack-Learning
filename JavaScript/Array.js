/*
  JavaScript Array Methods - Complete Learning File

  Run this file in Node.js or the browser console:
  node Array.js

  Arrays can store any data type. Their values are usually numbered with
  indexes starting at 0.
*/

console.log("=== 1. Creating arrays ===");

// Array literal - the easiest and most common way to create an array.
let numbers = [10, 20, 30, 40];
console.log("Array literal:", numbers);

// Array.of() creates an array from the arguments passed to it.
// Special: Array.of(7) creates [7]. A normal Array(7) creates an empty array
// with a length of 7.
let fromArguments = Array.of(7, 8, 9);
console.log("Array.of():", fromArguments);
console.log("Array(7) length:", Array(7).length);

// Array.from() creates an array from an iterable or array-like object.
let stringArray = Array.from("Code");
let countedArray = Array.from({ length: 5 }, (_, index) => index + 1);
console.log("Array.from() string:", stringArray);
console.log("Array.from() with mapping:", countedArray);

// Array constructor - note: it is mainly useful for creating an array by size.
let emptySizedArray = new Array(3);
console.log("new Array(3):", emptySizedArray);

// Spread syntax (...) copies values into a new array.
let copiedBySpread = [...numbers];
copiedBySpread.push(50);
console.log("Original after spread copy:", numbers);
console.log("Copied array:", copiedBySpread);

// Array.isArray() checks whether a value is an array.
console.log("Array.isArray(numbers):", Array.isArray(numbers));
console.log("Array.isArray('hello'):", Array.isArray("hello"));


console.log("\n=== 2. Accessing and updating elements ===");

let languages = ["JavaScript", "Python", "Java", "C++"];

console.log("First element:", languages[0]);
console.log("Last element:", languages[languages.length - 1]);

// at() allows positive indexes from the start and negative indexes from the end.
// Special: at(-1) gives the last element, without changing array length.
console.log("languages.at(1):", languages.at(1));
console.log("languages.at(-1):", languages.at(-1));

// Update an existing element.
languages[1] = "Ruby";
console.log("After languages[1] update:", languages);


console.log("\n=== 3. Adding and removing elements ===");

// push() adds one or more elements to the end and returns the new length.
let pushArray = ["red", "blue"];
let pushLength = pushArray.push("green", "yellow");
console.log("push():", pushArray, "New length:", pushLength);

// pop() removes and returns the last element.
let popArray = ["pen", "pencil", "eraser"];
let removedLast = popArray.pop();
console.log("pop() removed:", removedLast);
console.log("pop() remaining array:", popArray);

// unshift() adds elements to the beginning and returns the new length.
// Special: this shifts every existing index and is slower for large arrays.
let unshiftArray = ["middle", "last"];
let unshiftLength = unshiftArray.unshift("first", "second");
console.log("unshift():", unshiftArray, "New length:", unshiftLength);

// shift() removes and returns the first element.
// Special: this shifts every remaining index and is slower for large arrays.
let shiftArray = ["first", "second", "third"];
let removedFirst = shiftArray.shift();
console.log("shift() removed:", removedFirst);
console.log("shift() remaining array:", shiftArray);


console.log("\n=== 4. length and holes ===");

// length is one more than the highest existing index.
let lengthArray = ["a", "b", "c"];
console.log("length:", lengthArray.length);
lengthArray.length = 2;
console.log("Shortened with length:", lengthArray);

// Holes are empty indexes. Some methods skip them, while others process them.
let holesArray = ["A", , "C"];
console.log("Sparse array:", holesArray);
console.log("Second index is empty:", !(1 in holesArray));
console.log("Array length remains 3:", holesArray.length);


console.log("\n=== 5. splice() - add, remove, or replace by index ===");

// splice(start, deleteCount, ...items) changes the original array.
// It returns the deleted elements.
let spliceArray = ["January", "March", "April"];
let deletedWithSplice = spliceArray.splice(1, 0, "February");
console.log("splice() - add:", spliceArray);

spliceArray.splice(3, 1, "May");
console.log("splice() - replace:", spliceArray);

let replacementArray = ["task-1", "task-2", "task-3", "task-4"];
let removedWithSplice = replacementArray.splice(1, 2);
console.log("splice() - removed:", removedWithSplice);
console.log("splice() - remaining:", replacementArray);

// Negative start indexes count from the end.
let negativeSpliceArray = [1, 2, 3, 4];
negativeSpliceArray.splice(-2, 1);
console.log("splice() with negative index:", negativeSpliceArray);


console.log("\n=== 6. slice() - copy part of an array ===");

// slice(start, end) does not change the original array.
// The end index is excluded.
let sliceArray = ["A", "B", "C", "D", "E"];
let slicedArray = sliceArray.slice(1, 4);
console.log("slice(1, 4):", slicedArray);
console.log("Original remains:", sliceArray);
console.log("slice(2):", sliceArray.slice(2));
console.log("slice(-3):", sliceArray.slice(-3));
console.log("Copy without mutation:", sliceArray.slice());


console.log("\n=== 7. concat() - combine arrays ===");

// concat() returns a new array and does not change either original.
let firstArray = [1, 2];
let secondArray = [3, 4];
let thirdArray = [5, 6];
let combinedArray = firstArray.concat(secondArray, thirdArray, 7);
console.log("concat():", combinedArray);
console.log("Original first array:", firstArray);


console.log("\n=== 8. Searching methods ===");

let searchArray = ["book", "pen", "pencil", "pen"];

// indexOf() finds the first exact match.
// Special: it uses strict equality and returns -1 when not found.
console.log("indexOf('pen'):", searchArray.indexOf("pen"));
console.log("indexOf('marker'):", searchArray.indexOf("marker"));

// lastIndexOf() finds the last exact match.
console.log("lastIndexOf('pen'):", searchArray.lastIndexOf("pen"));

// includes() checks whether a value exists.
// Special: it can find NaN, unlike indexOf(NaN).
let nanArray = [10, NaN, 30];
console.log("includes('pencil'):", searchArray.includes("pencil"));
console.log("includes(NaN):", nanArray.includes(NaN));
console.log("indexOf(NaN):", nanArray.indexOf(NaN));

// find() returns the first element for which its function returns true.
let studentScores = [45, 68, 92, 73];
let firstPass = studentScores.find(score => score >= 70);
console.log("find() first passing score:", firstPass);

// findIndex() returns the index of the first matching element.
let firstPassIndex = studentScores.findIndex(score => score >= 70);
console.log("findIndex():", firstPassIndex);

// findLast() returns the last matching element.
let lastPass = studentScores.findLast(score => score >= 70);
console.log("findLast() last passing score:", lastPass);

// findLastIndex() returns the index of the last matching element.
let lastPassIndex = studentScores.findLastIndex(score => score >= 70);
console.log("findLastIndex():", lastPassIndex);


console.log("\n=== 9. Checking every/some value ===");

let ageArray = [18, 21, 25, 17];

// every() returns true only if every callback call is true.
console.log("Every person is an adult:",
    ageArray.every(age => age >= 18));

// some() returns true if at least one callback call is true.
console.log("Some person is under 18:",
    ageArray.some(age => age < 18));

// Both methods stop early once a final result is known.
console.log("Empty array.every():", [].every(() => false));
console.log("Empty array.some():", [].some(() => true));


console.log("\n=== 10. Iteration methods ===");

let fruitArray = ["apple", "banana", "mango"];

// forEach() runs a function once for every existing element.
// Special: it returns undefined and cannot stop with break.
fruitArray.forEach((fruit, index) =>
    console.log(`forEach(): index ${index} = ${fruit}`));

// map() creates a new array containing callback return values.
let priceArray = [100, 250, 400];
let discountedPrices = priceArray.map(price => price * 0.9);
console.log("map():", discountedPrices);
console.log("map() original:", priceArray);

// filter() creates a new array containing elements that pass a test.
let filteredScores = [35, 55, 80, 90, 49].filter(score => score >= 50);
console.log("filter():", filteredScores);

// reduce() combines values into one final result.
// The second argument is the initial accumulator.
let priceTotal = [100, 250, 400].reduce(
    (total, price) => total + price,
    0
);
console.log("reduce() total:", priceTotal);

// reduceRight() works like reduce(), but processes elements from right to left.
let reduceRightArray = ["A", "B", "C"];
let leftToRightString = reduceRightArray.reduce((text, item) => text + item, "");
let rightToLeftString = reduceRightArray.reduceRight(
    (text, item) => text + item,
    ""
);
console.log("reduce():", leftToRightString);
console.log("reduceRight():", rightToLeftString);

// flatMap() performs map() and then flat() in one operation.
let nestedWords = ["hello world", "good morning"];
let flatMappedWords = nestedWords.flatMap(sentence => sentence.split(" "));
console.log("flatMap():", flatMappedWords);


console.log("\n=== 11. Sorting and reversing ===");

let sortArray = [40, 5, 100, 15];

// sort() changes the original array.
// By default, values are converted to strings before sorting.
let defaultSortArray = [...sortArray];
defaultSortArray.sort();
console.log("sort() default:", defaultSortArray);

// Comparator: (a, b) < 0 moves a before b.
let ascendingArray = [...sortArray];
ascendingArray.sort((a, b) => a - b);
console.log("sort() ascending:", ascendingArray);

let descendingArray = [...sortArray];
descendingArray.sort((a, b) => b - a);
console.log("sort() descending:", descendingArray);

let names = ["Sagar", "Ankit", "Maya", "Ravi"];
names.sort((a, b) => a.localeCompare(b));
console.log("sort() names:", names);

// reverse() changes the original array.
let reverseArray = [1, 2, 3, 4];
reverseArray.reverse();
console.log("reverse():", reverseArray);

// toSorted() and toReversed() return new arrays and do not mutate originals.
// Special: these are newer methods, so some older browsers may not support them.
let stableArray = [30, 10, 20];
console.log("toSorted():", stableArray.toSorted((a, b) => a - b));
console.log("Original after toSorted():", stableArray);
console.log("toReversed():", stableArray.toReversed());
console.log("Original after toReversed():", stableArray);


console.log("\n=== 12. Filling and copying elements ===");

// fill(value, start, end) changes the original array.
// The end index is excluded.
let fillArray = [1, 2, 3, 4, 5];
fillArray.fill(0, 1, 4);
console.log("fill():", fillArray);

// with() returns a copy with one index changed.
// Special: it does not mutate the original array.
let withArray = ["red", "green", "blue"];
let changedWithArray = withArray.with(1, "yellow");
console.log("with():", changedWithArray);
console.log("with() original:", withArray);

// copyWithin(target, start, end) copies values inside the same array.
// It mutates the original and the end index is excluded.
let copyWithinArray = ["A", "B", "C", "D", "E"];
copyWithinArray.copyWithin(0, 3, 5);
console.log("copyWithin():", copyWithinArray);


console.log("\n=== 13. Flattening nested arrays ===");

// flat(depth) removes nested array levels.
// Special: depth defaults to 1.
let nestedArray = [1, [2, 3], [4, [5, 6]]];
console.log("flat():", nestedArray.flat());
console.log("flat(2):", nestedArray.flat(2));
console.log("Original nested array:", nestedArray);

// flat() also removes empty holes.
let nestedWithHole = [1, 2, , 4];
console.log("flat() sparse array:", nestedWithHole.flat());


console.log("\n=== 14. Joining and string conversion ===");

let joinArray = ["HTML", "CSS", "JavaScript"];

// join() returns a string using the separator passed as an argument.
console.log("join(' | '):", joinArray.join(" | "));
console.log("join(', '):", joinArray.join(", "));
console.log("join(' - '):", joinArray.join(" - "));

// Special: join() with no argument uses commas.
console.log("join():", joinArray.join());

// toString() creates a comma-separated string.
console.log("toString():", joinArray.toString());


console.log("\n=== 15. Keys, values, and entries ===");

let iteratorArray = ["first", "second", "third"];

// keys() provides indexes.
console.log("keys():");
for (let key of iteratorArray.keys()) {
    console.log(key);
}

// values() provides element values.
console.log("values():");
for (let value of iteratorArray.values()) {
    console.log(value);
}

// entries() provides [index, value] pairs.
console.log("entries():");
for (let [index, value] of iteratorArray.entries()) {
    console.log(index, value);
}

// Arrays are also iterable directly.
console.log("for...of:");
for (let value of iteratorArray) {
    console.log(value);
}


console.log("\n=== 16. Modern and useful array operations ===");

let modernArray = [3, 1, 4, 1, 5];

// toSpliced() returns a new array after splice-like changes.
// Special: it does not mutate the original.
console.log("toSpliced():", modernArray.toSpliced(2, 2, 99));
console.log("Original after toSpliced():", modernArray);

// Object.groupBy() is for grouped objects, not arrays, and support is limited.
// Grouping manually is supported by nearly all JavaScript runtimes:
let groupArray = [
    { name: "Laptop", category: "electronics" },
    { name: "Shirt", category: "clothing" },
    { name: "Phone", category: "electronics" }
];

let groupedByCategory = groupArray.reduce((groups, item) => {
    if (!groups[item.category]) {
        groups[item.category] = [];
    }
    groups[item.category].push(item);
    return groups;
}, {});
console.log("Manual grouping:", groupedByCategory);


console.log("\n=== 17. Spread syntax and destructuring ===");

let sourceArray = [10, 20, 30];

// Spread syntax can copy arrays and combine arrays.
let spreadCombined = [0, ...sourceArray, 40];
console.log("Spread combined:", spreadCombined);

// Destructuring reads values into separate variables.
let [firstValue, secondValue, ...remainingValues] = sourceArray;
console.log("Destructuring:", firstValue, secondValue, remainingValues);

// Rest parameters collect extra function arguments into an array.
function sumValues(...values) {
    return values.reduce((total, value) => total + value, 0);
}
console.log("Rest parameter sum:", sumValues(1, 2, 3, 4));


console.log("\n=== 18. Maximum and minimum values ===");

let numberArray = [12, 45, 7, 89, 23];

// Spread syntax passes every array value to Math.max or Math.min.
console.log("Maximum:", Math.max(...numberArray));
console.log("Minimum:", Math.min(...numberArray));


console.log("\n=== 19. Removing duplicates ===");

let duplicateArray = [1, 2, 2, 3, 3, 3, 4];

// Set removes duplicate values. Spread converts the Set back into an array.
let uniqueArray = [...new Set(duplicateArray)];
console.log("Unique array:", uniqueArray);


console.log("\n=== 20. Array data and object details ===");

let detailArray = ["a", "b", "c"];

// length shows the array size.
console.log("length:", detailArray.length);

// Indexing gives direct access but can create holes when skipping indexes.
detailArray[5] = "f";
console.log("Array after index 5 assignment:", detailArray);
console.log("Number of literal slots:", detailArray.length);
