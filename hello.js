//console.log("HI");
//const age = 18;
//let score = 0;
//const myName = "Xabi";
//console.log("My name is", myName);
//let numero = 6.5;
//numero++;
//console.log("The number is", numero);
function greet(name = "Pepe") {
    const resultado = "Welcome " + name; 
    return resultado;
}
let mensaxe = greet();
console.log(mensaxe);
// Arrays, empieza en la posición [0]
const cars = ["Saab", "Volvo", "BMW", 50];
console.log("Elemento da lista na terceira posición: ", cars[2]);
console.log("Elemento da lista na cuarta posición: ", cars[3]);
console.log("Número de elementos da lista: ", cars.length);
// Añade un elemento a la lista
cars.push("Renault");
console.log("Elemento da lista na quinta posición: ", cars[4]);
// Quita elemento de la lista
cars.pop();
console.log("Elemento da lista na quinta posición: ", cars[4]);
// Percorrer a lista
console.log("All Elements of CAR: ");
for (const car of cars) {
    // Mostramos cada elemento de la lista
    console.log(car);
}