// Func14. N sonini teskari yozib qaytaruvchi inverseNumber(N). QY.

function inverseNumber(N) {
    let reverse = 0;

    while (N > 0) {
        let digit = N % 10;
        reverse = reverse * 10 + digit;
        N = Math.floor(N / 10);
    }

    return reverse;
}

let n = +prompt("N sonini kiriting:");

console.log(inverseNumber(n));
