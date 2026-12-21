// For5. A dan B gacha bo'lgan butun sonlar yig'indisini hisoblang.

let a = +prompt("A sonini kiriting:");
let b = +prompt("B sonini kiriting:");
let summa = 0;

for (let i = a; i <= b; i++) {
    summa = summa + i;
}

console.log(summa);
