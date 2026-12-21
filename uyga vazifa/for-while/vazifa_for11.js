// For11. A haqiqiy sonining N-darajasini ko'paytirish orqali hisoblang.

let a = +prompt("A sonini kiriting:");
let n = +prompt("N sonini kiriting:");
let result = 1;

for (let i = 1; i <= n; i++) {
    result = result * a;
}

console.log(result);
