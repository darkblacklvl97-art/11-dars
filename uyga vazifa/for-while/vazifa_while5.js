// While5. N sonining raqamlarini teskari tartibda chiqaring.

let n = +prompt("N sonini kiriting:");

while (n > 0) {
    let digit = n % 10;
    console.log(digit);
    n = Math.floor(n / 10);
}
