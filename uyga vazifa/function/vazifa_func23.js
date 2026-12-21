// Func23. monthDays yordamida oldingi sanani DD.MM.YYYY shaklida qaytaruvchi prevDate(D, M, Y). QY.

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

function prevDate(D, M, Y) {
    D--;

    if (D < 1) {
        M--;

        if (M < 1) {
            M = 12;
            Y--;
        }

        D = monthDays(M, Y);
    }

    return String(D).padStart(2, "0") + "." + String(M).padStart(2, "0") + "." + Y;
}

let d = +prompt("Kunni kiriting:");
let m = +prompt("Oyni kiriting:");
let y = +prompt("Yilni kiriting:");

console.log(prevDate(d, m, y));
