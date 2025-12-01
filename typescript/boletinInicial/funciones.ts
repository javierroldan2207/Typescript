function multiplicar(n1:number,n2:number):number{
    return n1 *n2;
}

function saludar(nombre: string, apellido?:string) : string{
    if(apellido == undefined){
    return "Hola, " + nombre ;
    }else{
        return "Hola, " + nombre + " " + apellido;
    }
}

let calcularIVA = (precio:number)=> {
    return precio + precio*0.21;
}

console.log(multiplicar(3,6));
console.log(saludar("javier"));
console.log(saludar("Manolito" , "Gominola"));
console.log(calcularIVA(74));
console.log(calcularIVA(1));