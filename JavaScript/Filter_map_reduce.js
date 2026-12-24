/*
  JavaScript Array filter(), map(), and reduce()

  This file is a detailed, runnable guide to the three methods.
  Run it with: node Filter_map_reduce.js

  All three methods call a callback for each existing array element. The
  callback receives (element, index, originalArray). It can also receive a
  fourth argument when supplied as thisArg to filter() or map().

  Important shared behavior:
  - They do not change the original array when used normally.
  - They skip empty slots ("holes") in sparse arrays.
  - They visit indexes in ascending order (reduceRight visits in reverse).
  - Avoid adding/removing elements from the source array while iterating;
    doing so can make results confusing.
*/

const scores = [42, 87, 65, 93, 58];


console.log("=== 1. filter() - select items ===");

/*
  Syntax:
    const result = array.filter(callback(element, index, array), thisArg);

  filter() keeps an element when the callback returns a truthy value and
  leaves it out when the callback returns a falsy value. The callback is a
  test; its return value is not put into the result.

  The result is a new, shallow array:
  - Its length can be from zero up to the input length.
  - The original array is not changed.
  - Object elements are not cloned; the new array holds the same objects.
*/

// Type 1: Filter numbers by a comparison (greater-than-or-equal).
const passingScores = scores.filter(score => score >= 60);
console.log("Scores >= 60:", passingScores); // [87, 65, 93]

// Type 2: Use all callback arguments: value, index, and source array.
const scoresAtEvenIndexes = scores.filter((score, index, source) => {
    console.log(`Checking ${score} at index ${index} of ${source.length} scores`);
    return index % 2 === 0;
});
console.log("Items at even indexes:", scoresAtEvenIndexes); // [42, 65, 58]

// Type 3: Filter strings by text, length, or another condition.
const words = ["JavaScript", "map", "filter", "reduce", "JS"];
console.log("Long words:", words.filter(word => word.length >= 5));
console.log("Words containing 'e':", words.filter(word => word.includes("e")));

// Type 4: Filter objects by one or more property conditions.
const products = [
    { name: "Keyboard", price: 70, inStock: true },
    { name: "Mouse", price: 25, inStock: false },
    { name: "Monitor", price: 180, inStock: true }
];
const affordableInStock = products.filter(product =>
    product.price < 100 && product.inStock
);
console.log("Affordable products in stock:", affordableInStock);

// Type 5: Keep values that are truthy (for example, remove null/undefined).
const mixedValues = [0, "hello", "", null, 12, undefined, false];
console.log("Truthy values:", mixedValues.filter(Boolean));
// Caution: Boolean filtering also removes 0, "", false, and NaN. If those
// values are valid data, write the exact test instead:
console.log("Only non-nullish values:",
    mixedValues.filter(value => value !== null && value !== undefined));

// An element is kept for any truthy callback result, not only literal true.
console.log("Truthy test result:", [1, 2, 3].filter(number => number));
console.log("No matches:", scores.filter(score => score > 100)); // []


console.log("\n=== 2. map() - transform every item ===");

/*
  Syntax:
    const result = array.map(callback(element, index, array), thisArg);

  map() calls the callback for each existing element and stores each returned
  value in a new array at the corresponding index.
  - The output has the same length as the input (including holes).
  - The callback's returned value becomes the new element.
  - The original array is not changed.
  - Mapping objects does not clone them unless the callback creates new ones.

  Use map() when the question is "what should each item become?"
*/

// Type 1: Convert each number into another number.
const doubledScores = scores.map(score => score * 2);
console.log("Doubled scores:", doubledScores);
console.log("Original scores are unchanged:", scores);

// Type 2: Convert values to a different type (numbers become strings).
const scoreLabels = scores.map((score, index) => `#${index + 1}: ${score}`);
console.log("Formatted labels:", scoreLabels);

// Type 3: Project objects into a selected property or a display-friendly value.
const productNames = products.map(product => product.name);
console.log("Product names:", productNames);

// Type 4: Create a new object for each input object (a shallow transformation).
const productCards = products.map(product => ({
    title: product.name,
    priceLabel: `$${product.price.toFixed(2)}`,
    available: product.inStock ? "In stock" : "Unavailable"
}));
console.log("Product cards:", productCards);

// Type 5: Use the index when the output depends on position.
const indexedWords = words.map((word, index) => `${index + 1}. ${word}`);
console.log("Numbered words:", indexedWords);

// Type 6: Return arrays from the callback. map() keeps them nested.
const sentences = ["learn js", "write code"];
const splitWords = sentences.map(sentence => sentence.split(" "));
console.log("map() keeps nested arrays:", splitWords);
// To map and then flatten one level, use flatMap() (or map().flat()).
console.log("flatMap() result:", sentences.flatMap(sentence => sentence.split(" ")));

// Common mistake: braces create a function body, so explicitly return a value.
const correctlyMapped = scores.map(score => {
    return score + 1;
});
console.log("Block body with return:", correctlyMapped);
// This would produce [undefined, ...] because there is no return:
// const wrong = scores.map(score => { score + 1; });


console.log("\n=== 3. reduce() - combine items into one result ===");

/*
  Syntax:
    const result = array.reduce(
      callback(accumulator, currentValue, index, array),
      initialValue
    );

  reduce() carries an accumulator through the array:
  1. The accumulator starts as initialValue.
  2. The callback runs for each element.
  3. The callback's return becomes the next accumulator.
  4. After the last element, reduce() returns the accumulator.

  Unlike filter() and map(), reduce() can return any type: a number, string,
  object, array, Map, or another value. Always provide initialValue in most
  application code: it defines the result type and makes empty arrays safe.
*/

// Type 1: Reduce to a number - sum.
const totalScore = scores.reduce((total, score) => total + score, 0);
console.log("Total score:", totalScore);

// Type 2: Reduce to a number - product. The identity value for multiplication
// is 1 (starting with 0 would make every product equal 0).
const productOfNumbers = [2, 3, 4].reduce((product, number) => product * number, 1);
console.log("Product:", productOfNumbers); // 24

// Type 3: Reduce to a number - maximum. -Infinity also handles an empty input.
const largestScore = scores.reduce((largest, score) =>
    score > largest ? score : largest, -Infinity
);
console.log("Largest score:", largestScore);

// Type 4: Reduce to a string.
const joinedWords = words.reduce((text, word) =>
    text === "" ? word : `${text}, ${word}`, ""
);
console.log("Joined words:", joinedWords);
// For simple joining, array.join(", ") is usually clearer than reduce().

// Type 5: Reduce to an object - count values (a frequency table).
const votes = ["red", "blue", "red", "green", "blue", "red"];
const voteCounts = votes.reduce((counts, color) => {
    counts[color] = (counts[color] || 0) + 1;
    return counts; // Returning the accumulator is required for the next step.
}, {});
console.log("Vote counts:", voteCounts);

// Type 6: Reduce to an object - group records by a property.
const people = [
    { name: "Ava", team: "A" },
    { name: "Noah", team: "B" },
    { name: "Mia", team: "A" }
];
const peopleByTeam = people.reduce((groups, person) => {
    if (!groups[person.team]) {
        groups[person.team] = [];
    }
    groups[person.team].push(person);
    return groups;
}, {});
console.log("People grouped by team:", peopleByTeam);

// Type 7: Reduce to an array - flatten nested arrays one level.
const nestedNumbers = [[1, 2], [3], [4, 5]];
const flattenedNumbers = nestedNumbers.reduce((flat, group) => {
    return flat.concat(group);
}, []);
console.log("Flattened:", flattenedNumbers);
// For this task, nestedNumbers.flat() is shorter and usually preferred.

// Type 8: Reduce to a Map (useful when keys should not be object property names).
const scoresByName = [
    ["Ava", 87],
    ["Noah", 93]
].reduce((result, [name, score]) => {
    result.set(name, score);
    return result;
}, new Map());
console.log("Map lookup for Ava:", scoresByName.get("Ava"));


console.log("\n=== 4. reduce() edge cases and direction ===");

// With an initial value, an empty array returns that value and calls no callback.
console.log("Empty reduce with initial value:",
    [].reduce((total, number) => total + number, 0)); // 0

// Without an initial value, reduce uses the first element as the starting
// accumulator and begins callbacks at the second element. Empty arrays throw
// TypeError, and a one-element array does not call the callback at all.
const sumWithoutInitialValue = [10, 20, 30].reduce((total, number) => total + number);
console.log("Reduce without initial value:", sumWithoutInitialValue);
// Avoid this error: [].reduce((total, number) => total + number);

// reduceRight() has the same accumulator rules, but visits from right to left.
const rightToLeftText = ["first", "middle", "last"].reduceRight(
    (result, word) => result + (result ? " <- " : "") + word,
    ""
);
console.log("reduceRight() order:", rightToLeftText); // last <- middle <- first


console.log("\n=== 5. Chaining and choosing the right method ===");

// Chain when each step has a clear job: select first, then transform.
const passingScoreLabels = scores
    .filter(score => score >= 60)
    .map(score => `Passing score: ${score}`);
console.log("Filtered then mapped:", passingScoreLabels);

// Choose filter when keeping/discarding whole input items.
// Choose map when changing each input item one-for-one.
// Choose reduce when combining items into a single accumulated result.
// A reducer can do many things, but map(), filter(), find(), some(), every(),
// join(), or flat() may express a simpler intent more clearly.