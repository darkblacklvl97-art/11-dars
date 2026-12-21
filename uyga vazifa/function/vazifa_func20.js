// Func20. Berilgan vaqtdan 1 sekund oldingi vaqtni HH:MM:SS ko'rinishida qaytaruvchi decTime(H, M, S).

function decTime(H, M, S) {
    S--;

    if (S < 0) {
        S = 59;
        M--;
    }

    if (M < 0) {
        M = 59;
        H--;
    }

    if (H < 0) {
        H = 23;
    }

    return String(H).padStart(2, "0") + ":" +
           String(M).padStart(2, "0") + ":" +
           String(S).padStart(2, "0");
}

let h = +prompt("Soatni kiriting:");
let m = +prompt("Minutni kiriting:");
let s = +prompt("Sekundni kiriting:");

console.log(decTime(h, m, s));
