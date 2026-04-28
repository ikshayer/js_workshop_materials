const nums = [1, 2, 3];
const copy = [...nums];
copy[1] = 5;

console.log(nums);
console.log(copy);

// Think about it like this, if spread operators didn't exist then you would
// have to use a loop and create a new array just so it doesn't have a 
// pointer to the original.

const newNums = [...nums, 4];
console.log(newNums);

const combined = [...nums, ...copy];
console.log(combined)

// Can also copy objects

const user = {
    name: "Alice", 
    age: 20
}

const updatedUser = {
    ...user,
    age: 21
}

console.log(user);
console.log(updatedUser); // WOOOOAGHHH

const copy1 = {...user};
copy1.age = 21;

console.log(user);

const [first, ...rest] = [1, 2, 3]
const arr = [...rest, 4];

console.log(arr);



const newUser = {
    name: "Onion",
    age: 19,
    interests: ["anime", "coding", "badminton"] // This is another reference type inside a reference type
}

const shallowUser = {...newUser};
shallowUser.interests[1] = "pokemon";

console.log(newUser); // Index 1 changes to pokemon in newUser too

// So the correct way to copy is:

const deepUser = {...newUser, interests: [...newUser.interests]};
deepUser.interests[0] = "Haikyuu";

console.log(deepUser); // Now index 0 doesn't change in newUser


