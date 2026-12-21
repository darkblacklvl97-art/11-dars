// While10. N soni tub yoki tub emasligini while yordamida aniqlang.

let n = +prompt("N sonini kiriting:");
let i = 1;
let count = 0;

while (i <= n) {
    if (n % i === 0) {
        count++;
    }

    i++;
}

if (n > 1 && count === 2) {
    console.log("Tub son");
} else {
    console.log("Tub son emas");
}
