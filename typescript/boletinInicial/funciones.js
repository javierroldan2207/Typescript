function multiplicar(n1, n2) {
    return n1 * n2;
}
function saludar(nombre, apellido) {
    if (apellido == undefined) {
        return "Hola, " + nombre;
    }
    else {
        return "Hola, " + nombre + " " + apellido;
    }
}
var calcularIVA = function (precio) {
    return precio + precio * 0.21;
};
console.log(multiplicar(3, 6));
console.log(saludar("javier"));
console.log(saludar("Manolito", "Gominola"));
console.log(calcularIVA(74));
console.log(calcularIVA(1));
