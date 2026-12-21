// Func15. inverseNumber yordamida N soni palindromligini aniqlovchi isPalindrom(N). QY.

function inverseNumber(N) {
    let reverse = 0;

    while (N > 0) {
        let digit = N % 10;
        reverse = reverse * 10 + digit;
        N = Math.floor(N / 10);
    }

    return reverse;
}

function isPalindrom(N) {
    return N === inverseNumber(N);
}

let n = +prompt("N sonini kiriting:");

console.log(isPalindrom(n));
