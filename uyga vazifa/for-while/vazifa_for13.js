// For13. Bir siklda A ning 1 dan N gacha darajalarini chiqaring va S = 1 + a¹ + ... + aⁿ ni hisoblang.

let a = +prompt("A sonini kiriting:");
let n = +prompt("N sonini kiriting:");
let result = 1;
let summa = 1;

for (let i = 1; i <= n; i++) {
    result = result * a;
    summa = summa + result;
    console.log(result);
}

console.log(`Yig'indi: ${summa}`);
