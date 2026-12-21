// For18. Sonning barcha musbat bo'luvchilarini, ularning sonini va yig'indisini chiqaring.

let n = +prompt("N sonini kiriting:");
let count = 0;
let summa = 0;

for (let i = 1; i <= n; i++) {
    if (n % i === 0) {
        console.log(i);
        count++;
        summa = summa + i;
    }
}

console.log(`Bo'luvchilar soni: ${count}`);
console.log(`Bo'luvchilar yig'indisi: ${summa}`);
