// For9. S = 1.1 * 1.2 * 1.3 * ... * n ko'paytmasini hisoblang.

let n = +prompt("N sonini kiriting:");
let result = 1;

for (let i = 11; i <= n * 10; i++) {
    result = result * (i / 10);
}

console.log(result);
