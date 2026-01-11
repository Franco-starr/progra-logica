export class Car {

    static className = 'Car';

    public readonly brand: string;
    public doors: number;
    public fuelTank: number;
    public isRunning: boolean;
    public type: string;

    private readonly createdAt: number;

    constructor ( brand2: string, type2: string ) {
        //Este es el unico que cambia los datos del read only
        this.brand = brand2;
        this.doors = 0;
        this.fuelTank = 0;
        this.isRunning = false;
        this.type = type2;

        this.createdAt = 4325252352;
    }
    
    //gas: number
    //gas > 100, this.fullTank = 100
    //gas tiene positivo
    //si ya esta lleno, no sobre llenar
    //si el tanque es 50 y añado 20 el valor del fueltanks seria 70
    //si el fueltanks es 90 y añado 50 fueltank deberia de ser 100
    fillTank( gas: number ){
        if (gas <= 0 ){
            console.log('La gasolina tiene que ser mayor que 0');
            return;
        }
        let newFuelTank = this.fuelTank + gas;
        if ( newFuelTank >= 100 ){
            this.fuelTank = 100;
        } else {
            this.fuelTank = newFuelTank;
        }
        
    }


    turnOn() {

        if ( this.isRunning ) {
            console.log('El carro ya estaba encendido, el carro se daño...')
            return;
        } 

        if (this.fuelTank <= 0 ){
            console.log('El carro no tiene gasolina ');
            return
        }
            this.isRunning = true;
            console.log('El carro esta encendido');
        
    }
} 

let myMazda = new Car( 'Mazda','Sedal' ); //Esta variable nueva va a recibir las variables o propiedades de los carros
console.log(myMazda.brand);

console.log( myMazda );
myMazda.fillTank(100);
myMazda.turnOn(); 
console.log( myMazda );

console.log( Car.className);