// Func3. Sonning ishorasini -1, 0 yoki 1 shaklida qaytaruvchi sign(n) funksiyasi. QY.

function sign(n) {
    if (n < 0) {
        return -1;
    }

    if (n > 0) {
        return 1;
    }

    return 0;
}

let n = +prompt("N sonini kiriting:");

console.log(sign(n));
