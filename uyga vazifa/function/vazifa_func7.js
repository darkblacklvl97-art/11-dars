// Func7. Arifmetik amalni bajaruvchi calc(A, B, S). Noma'lum amal uchun 0 qaytaring. QY.

function calc(A, B, S) {
    switch (S) {
        case "+":
            return A + B;
        case "-":
            return A - B;
        case "*":
            return A * B;
        case "/":
            if (B === 0) {
                return 0;
            }
            return A / B;
        default:
            return 0;
    }
}

let a = +prompt("A sonini kiriting:");
let b = +prompt("B sonini kiriting:");
let s = prompt("Amalni kiriting: +, -, *, /");

console.log(calc(a, b, s));
