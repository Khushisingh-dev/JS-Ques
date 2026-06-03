const arr = [12, 24, 36, 48, 60];

let total = 0;

for (let i = 0; i < arr.length; i++) {
    total = total + arr[i]
}

avg = total / arr.length;

console.log("Average is:", avg);