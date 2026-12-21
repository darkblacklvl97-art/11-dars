// Func13. digitCount funksiyasi yordamida K sonining chapdan N-raqamini qaytaruvchi digitNth(K, N). Raqam yetarli bo'lmasa -1. QY.

function digitCount(K) {
    let count = 0;

    while (K > 0) {
        count++;
        K = Math.floor(K / 10);
    }

    return count;
}

function digitNth(K, N) {
    let count = digitCount(K);

    if (N < 1 || N > count) {
        return -1;
    }

    for (let i = count; i > N; i--) {
        K = Math.floor(K / 10);
    }

    return K % 10;
}

let k = +prompt("K sonini kiriting:");
let n = +prompt("Raqam o'rnini kiriting:");

console.log(digitNth(k, n));
