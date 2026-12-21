// While2. A kesmaga nechta B kesma joylashtirish mumkinligini aniqlang. Ko'paytirish va bo'lish ishlatilmasin.

let a = +prompt("A sonini kiriting:");
let b = +prompt("B sonini kiriting:");
let count = 0;

if (a > b && b > 0) {
    while (a >= b) {
        a = a - b;
        count++;
    }

    console.log(`Kesmalarning soni: ${count}`);
} else {
    alert("Sonlarni to'g'ri kiriting!");
}
