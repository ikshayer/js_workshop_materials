// greet("Shayer");
// greet2("SHayer")

// Normal function
function greet(name){
    console.log(`hi ${name}`);
}

// Arrow function
const greet2 = (name) => {
    console.log(`hi ${name}`);
}

sum(2, 4);

function sum() {
    console.log(arguments[0]);
}