const numbers = [1, 2, 3, 4];
const slicedNumbers = numbers.slice(1, 4); // Slices a portion of the array

const len = numbers.length; // gives size of array

// To enter a value at the end of an array
numbers.push(5);
console.log(numbers);

// To remove value from the end of an array;
numbers.pop();
console.log(numbers);

numbers[10] = 6
console.log(numbers)

// console.log(numbers[5])

// Array methods

const newArray = [1, 3, 45, 123, 4, 13, 87, 45]

// This method filters out the array based on a condition
const filtered = newArray.filter((val, i) => val > 45);
// console.log(filtered); // Output: [123, 87]

let res = 0;

// This method to explain simply uses the data from the array to present it some other way
// This is pretty important I would say
const mappedArray = newArray.map((val, i) => ({
    id: i,
    value: val,
    sum: res+=val
}));
// console.log(mappedArray);

const initialValue = 0;

// This method basically goes through all the values of the array to perform some sort of calculation
// and return a result
// For example, over here, we are simply calculating the total of all the values that are greater than 45
// so 123 + 87 = 210
// accumulator is the total value that keeps on updating, curr is the current value in the array
// initialValue is, well, the initial value
const sum = newArray.reduce((accumulator, curr) => {
    if(curr > 45) return accumulator + curr;
    return accumulator;
}, initialValue);

// console.log(sum);

const newArr = ['a', 'b', 'c', 'd', 'e'];

//const sum2 = newArr.reduce((acc, curr) => acc + curr, 'a');
// console.log(sum2);