// While3. N soni 3 ning darajasi ekanligini bo'lish va qoldiq olishsiz aniqlang.

let n = +prompt("N sonini kiriting:");
let result = 1;

while (result < n) {
    result = result * 3;
}

if (result === n) {
    console.log("3 ning darajasi");
} else {
    console.log("3 ning darajasi emas");
}
