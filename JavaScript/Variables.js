const accountId = 1234
let accountName = "John Doe"
let accountEmail = "johndoe@example.com"
var accountBalance = 1000.50
accountCity = "New York" // Implicitly declared variable (not recommended)

// accountId = 5678 // Reassigning the value of accountId is not allowed since it's a constant 

// console.log(accountCity);

console.table([accountId, accountBalance, accountName, accountCity])
