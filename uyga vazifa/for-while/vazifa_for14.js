// For14. Bir siklda S = 1! + 2! + ... + n! yig'indisini hisoblang.

let n = +prompt("N sonini kiriting:");
let factorial = 1;
let summa = 0;

for (let i = 1; i <= n; i++) {
    factorial = factorial * i;
    summa = summa + factorial;
}

console.log(summa);
