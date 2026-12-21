// From 1 to 10
console.log("The numbers from 1 to 10:");
for (let n = 0; n <= 10; n = n + 1) {
    console.log(n);
}
// En una misma linea (impreso)
console.log("The numbers from 1 to 10: ")
let cadea = "";
for (let n = 1; n <= 10; n = n + 1) {
    cadea = cadea + n;
    if (n != 10){
        cadea = cadea + "-";
    }
}
console.log(cadea);
console.log("========================");
// From 10 to 1
console.log("The numbers from 10 to 1:");
for (let n = 10; n > 0; n = n - 1) {
    console.log(n);
}
console.log("========================");
// Even numbers
console.log("Even numbers from 1 to 20: ");
for (let numero = 2; numero <= 20; numero = numero + 2){
    console.log(numero);
}