// For16. S = 1^1 + 2^2 + ... + N^N yig'indisini hisoblang.

let n = +prompt("N sonini kiriting:");
let summa = 0;

for (let i = 1; i <= n; i++) {
    summa = summa + i ** i;
}

console.log(summa);
