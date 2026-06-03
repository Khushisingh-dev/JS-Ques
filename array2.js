const arr = [12, 56, 78, 23, 2];

let smallest = arr[0];
for (let i = 1; i < arr.length; i++) {
    if (arr[i] < smallest) {
        smallest = arr[i];
    }
}

console.log("smallest number:",smallest);