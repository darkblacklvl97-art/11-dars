// While9. Palindrom sonni tekshiring. true yoki false chiqaring.

let n = +prompt("N sonini kiriting:");
let original = n;
let reverse = 0;

while (n > 0) {
    let digit = n % 10;
    reverse = reverse * 10 + digit;
    n = Math.floor(n / 10);
}

console.log(original === reverse);
