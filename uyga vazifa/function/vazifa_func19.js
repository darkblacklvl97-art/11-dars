// Func19. Soat, minut va sekundni umumiy sekundga aylantiruvchi invertTime(H, M, S).

function invertTime(H, M, S) {
    return H * 3600 + M * 60 + S;
}

let h = +prompt("Soatni kiriting:");
let m = +prompt("Minutni kiriting:");
let s = +prompt("Sekundni kiriting:");

console.log(invertTime(h, m, s));
