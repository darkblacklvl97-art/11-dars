// For10. n² = 1 + 3 + 5 + ... + (2*n-1). Har bir qo'shishdan keyin yig'indini chiqaring.

let n = +prompt("N sonini kiriting:");
let summa = 0;

for (let i = 1; i <= 2 * n - 1; i += 2) {
    summa = summa + i;
    console.log(summa);
}
