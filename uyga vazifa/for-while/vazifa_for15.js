// For15. S = 1^K + 2^K + ... + N^K yig'indisini hisoblang.

let n = +prompt("N sonini kiriting:");
let k = +prompt("K sonini kiriting:");
let summa = 0;

for (let i = 1; i <= n; i++) {
    summa = summa + i ** k;
}

console.log(summa);
