// While7. N soni raqamlari orasida 2 bor yoki yo'qligini aniqlang.

let n = +prompt("N sonini kiriting:");
let found = false;

while (n > 0) {
    let digit = n % 10;

    if (digit === 2) {
        found = true;
        break;
    }

    n = Math.floor(n / 10);
}

if (found === true) {
    console.log("2 raqami bor");
} else {
    console.log("2 raqami yo'q");
}
