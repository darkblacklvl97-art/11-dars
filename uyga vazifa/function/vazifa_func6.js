// Func6. A va B orasidagi butun sonlar yig'indisini qaytaruvchi sumRange(A, B). A > B bo'lsa 0. QY.

function sumRange(A, B) {
    let summa = 0;

    for (let i = A; i <= B; i++) {
        summa = summa + i;
    }

    return summa;
}

let a = +prompt("A sonini kiriting:");
let b = +prompt("B sonini kiriting:");

console.log(sumRange(a, b));
