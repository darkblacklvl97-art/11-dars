// For2. A va B orasidagi butun sonlarni A va B dan tashqari, kamayish tartibida va sonlar sonini chiqaring.

let a = +prompt("A sonini kiriting:");
let b = +prompt("B sonini kiriting:");
let count = 0;

for (let i = b - 1; i > a; i--) {
    console.log(i);
    count++;
}

console.log(`Sonlar soni: ${count}`);
