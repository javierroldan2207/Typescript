class Coche {
    marca: string;
    modelo: string;
    año: number;

    constructor(marca: string, modelo: string, año: number) {
        this.marca = marca;
        this.modelo = modelo;
        this.año = año;
    }

    detalles(coche:Coche): string{
        return "Marca: "+coche.marca+" Modelo: "+coche.modelo+" Año: "+coche.año;
    }
    
}

