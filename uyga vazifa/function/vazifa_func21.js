// Func21. Yil kabisa yili bo'lsa true qaytaruvchi isLeapYear(Y).

function isLeapYear(Y) {
    if (Y % 400 === 0) {
        return true;
    }

    if (Y % 100 === 0) {
        return false;
    }

    return Y % 4 === 0;
}

let y = +prompt("Yilni kiriting:");

console.log(isLeapYear(y));
