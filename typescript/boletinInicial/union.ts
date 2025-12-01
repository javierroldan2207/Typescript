let id : number | string;

console.log(id=2);
console.log(id="hola");

interface Producto {
    nombre: string;
    precio:number;
    disponible:boolean;
}

let producto: Producto = {
    nombre: "Bolso",
    precio: 23,
    disponible:true
};

console.log(producto.nombre);
console.log(producto.precio);
console.log(producto.disponible);