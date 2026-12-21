// For19. N soni tub yoki tub emasligini aniqlang.

let n = +prompt("N sonini kiriting:");
let count = 0;

for (let i = 1; i <= n; i++) {
    if (n % i === 0) {
        count++;
    }
}

if (n > 1 && count === 2) {
    console.log("Tub son");
} else {
    console.log("Tub son emas");
}
