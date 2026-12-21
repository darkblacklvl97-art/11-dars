// Func4. A*x² + B*x + C = 0 kvadrat tenglamaning haqiqiy ildizlari sonini qaytaruvchi numberOfRoots(A, B, C). QY.

function numberOfRoots(A, B, C) {
    let D = B ** 2 - 4 * A * C;

    if (D > 0) {
        return 2;
    }

    if (D === 0) {
        return 1;
    }

    return 0;
}

let a = +prompt("A sonini kiriting:");
let b = +prompt("B sonini kiriting:");
let c = +prompt("C sonini kiriting:");

console.log(numberOfRoots(a, b, c));
