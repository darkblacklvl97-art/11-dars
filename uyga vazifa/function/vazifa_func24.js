// Func24. monthDays yordamida keyingi sanani DD.MM.YYYY shaklida qaytaruvchi nextDate(D, M, Y). QY.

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

function nextDate(D, M, Y) {
    D++;

    if (D > monthDays(M, Y)) {
        D = 1;
        M++;

        if (M > 12) {
            M = 1;
            Y++;
        }
    }

    return String(D).padStart(2, "0") + "." + String(M).padStart(2, "0") + "." + Y;
}

let d = +prompt("Kunni kiriting:");
let m = +prompt("Oyni kiriting:");
let y = +prompt("Yilni kiriting:");

console.log(nextDate(d, m, y));
