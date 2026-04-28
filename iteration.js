const arr = [3, 4, 12, 4, 5];
let res = 0;

for (let i = 0; i < arr.length; i++){
    res += arr[i];
}

console.log(res);

// This is for finding index in array
for(const i in arr){
    // console.log(i);
}

// This is for finding value instead of index
for (const val of arr){
    console.log(val);
}
