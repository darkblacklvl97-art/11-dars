// For17. A soni 1 marta, A+1 soni 2 marta va hokazo B gacha chiqaring.

let a = +prompt("A sonini kiriting:");
let b = +prompt("B sonini kiriting:");
let count = 1;

for (let i = a; i <= b; i++) {
    for (let j = 1; j <= count; j++) {
        console.log(i);
    }
    count++;
}
