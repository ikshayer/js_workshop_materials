const colors = ["red", "green", "blue"];

// const first = colors[0];
// const second = colors[1];

const [first, second] = colors;

// console.log(first, second);

const [, , third] = colors;

console.log(third);

const [...rest] = colors;
console.log(rest);

const [a, b = "default"] = ["hello"];

console.log(a, b)

const user = {
    name: "Alice",
    age: 20
}

// const name = user.name; // The normal way
// const age = user.age;

// Destructuring
const {name, age} = user;

const {name : username} = user; // Can also rename variables
console.log(username);

const {role = "student"} = user; // Default values

// Pretty useful in destructuring function parameters, and we WILL use this later on.
function greet({name}) {
    console.log(`hi ${name}`);
}

greet(user); 