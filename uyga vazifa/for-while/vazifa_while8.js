// While8. N soni raqamlari orasida toq raqam borligini aniqlang.

let n = +prompt("N sonini kiriting:");
let found = false;

while (n > 0) {
    let digit = n % 10;

    if (digit % 2 !== 0) {
        found = true;
        break;
    }

    n = Math.floor(n / 10);
}

if (found === true) {
    console.log("Toq raqam bor");
} else {
    console.log("Toq raqam yo'q");
}
