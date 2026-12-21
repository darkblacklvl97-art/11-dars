// For12. Bir siklda A sonining 1 dan N gacha barcha darajalarini chiqaring.

let a = +prompt("A sonini kiriting:");
let n = +prompt("N sonini kiriting:");
let result = 1;

for (let i = 1; i <= n; i++) {
    result = result * a;
    console.log(result);
}
