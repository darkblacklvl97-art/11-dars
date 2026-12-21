// For8. S = 1 + 1/2 + 1/3 + ... + 1/n yig'indisini hisoblang.

let n = +prompt("N sonini kiriting:");
let summa = 0;

for (let i = 1; i <= n; i++) {
    summa = summa + 1 / i;
}

console.log(summa);
