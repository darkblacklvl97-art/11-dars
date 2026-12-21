// For6. A dan B gacha bo'lgan butun sonlar ko'paytmasini hisoblang.

let a = +prompt("A sonini kiriting:");
let b = +prompt("B sonini kiriting:");
let result = 1;

for (let i = a; i <= b; i++) {
    result = result * i;
}

console.log(result);
