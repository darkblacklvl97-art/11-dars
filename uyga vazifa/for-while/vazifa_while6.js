// While6. N sonining raqamlari yig'indisi va raqamlari sonini toping.

let n = +prompt("N sonini kiriting:");
let summa = 0;
let count = 0;

while (n > 0) {
    let digit = n % 10;
    summa = summa + digit;
    count++;
    n = Math.floor(n / 10);
}

console.log(`Raqamlar yig'indisi: ${summa}`);
console.log(`Raqamlar soni: ${count}`);
