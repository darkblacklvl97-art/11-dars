// For1. A va B orasidagi barcha butun sonlarni (A va B ham) va sonlar sonini chiqaring.

let a = +prompt("A sonini kiriting:");
let b = +prompt("B sonini kiriting:");
let count = 0;

for (let i = a; i <= b; i++) {
    console.log(i);
    count++;
}

console.log(`Sonlar soni: ${count}`);
