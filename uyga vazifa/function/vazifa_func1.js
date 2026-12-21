// Func1. A sonining ixtiyoriy N-darajasini qaytaruvchi power(a, n) funksiyasini yozing. QY.

function power(a, n) {
    return a ** n;
}

let a = +prompt("A sonini kiriting:");
let n = +prompt("Darajani kiriting:");

console.log(power(a, n));
