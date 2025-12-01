let nombre : string ;
let edad : number;
let activo : boolean;

console.log(nombre = "javier");
console.log(edad = 22);
console.log(activo = true);

let numeros: number[] = [1,2,3,4];

interface Persona {
    nombre: string;
    edad: number;
    activo: boolean;
}

let persona: Persona = {
    nombre : 'juan',
    edad : 22,
    activo : false
};

console.log(persona.nombre);
console.log(persona.edad);
console.log(persona.activo);