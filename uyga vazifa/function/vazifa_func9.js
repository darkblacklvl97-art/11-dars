// Func9. A, B, C sonlarini kichikdan kattaga chiqaruvchi sortABC(a, b, c). QYM.

function sortABC(a, b, c) {
    let temp;

    if (a > b) {
        temp = a;
        a = b;
        b = temp;
    }

    if (a > c) {
        temp = a;
        a = c;
        c = temp;
    }

    if (b > c) {
        temp = b;
        b = c;
        c = temp;
    }

    console.log(a, b, c);
}

let a = +prompt("A sonini kiriting:");
let b = +prompt("B sonini kiriting:");
let c = +prompt("C sonini kiriting:");

sortABC(a, b, c);
