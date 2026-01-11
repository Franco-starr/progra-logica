import { 
    addTwoNumbers, 
    divideTwoNumbers, 
    substractTwoNumbers, 
    timesTwoNumbers 
} from "../helper/math-helpers";

export function great( name: string = 'Mundo' ){ 
    //funcion creada, si no recibe un parametro la funcion la variable se llamara mundo
    console.log('hola ' + name );

}

let num1 = 20;
let num2 = 50;

let total: number = addTwoNumbers( 30, 20 );
let total2: number = substractTwoNumbers( num1, num2 );
let total3: number = timesTwoNumbers( num1, num2 );
let total4: number = divideTwoNumbers( num1, num2 );

console.log( 'add: ', total );
console.log( 'substrac: ', total2 );
console.log( 'Times: ', total3 );
console.log( 'divide: ', total4 );
// let firtsName = 'Juan';

// great( firtsName ); //llamar la funcion recibe un parametro 

