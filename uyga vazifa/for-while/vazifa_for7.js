// For7. A dan B gacha bo'lgan butun sonlar kvadratlarining yig'indisini hisoblang.

let a = +prompt("A sonini kiriting:");
let b = +prompt("B sonini kiriting:");
let summa = 0;

for (let i = a; i <= b; i++) {
    summa = summa + i ** 2;
}

console.log(summa);
