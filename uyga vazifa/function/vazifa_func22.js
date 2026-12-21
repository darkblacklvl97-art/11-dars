// Func22. isLeapYear yordamida yilning M-oyidagi kunlar sonini qaytaruvchi monthDays(M, Y).

function isLeapYear(Y) {
    if (Y % 400 === 0) {
        return true;
    }

    if (Y % 100 === 0) {
        return false;
    }

    return Y % 4 === 0;
}

function monthDays(M, Y) {
    switch (M) {
        case 1:
        case 3:
        case 5:
        case 7:
        case 8:
        case 10:
        case 12:
            return 31;

        case 4:
        case 6:
        case 9:
        case 11:
            return 30;

        case 2:
            if (isLeapYear(Y)) {
                return 29;
            }
            return 28;

        default:
            return 0;
    }
}

let m = +prompt("Oyni kiriting:");
let y = +prompt("Yilni kiriting:");

console.log(monthDays(m, y));
