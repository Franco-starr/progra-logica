export let numbers = [1, 6, 8, 4, 2, 7, 10, 3, 5 ];
let par = 0;
let impar = 0;
//El % es para obtener el resto de la division de la cuenta
for ( let i = 0; i < numbers.length; i++ ){

    let resto = numbers[i] % 2;

    if ( resto === 0 ){
        
        par = resto;
        console.log( numbers[i], ' es numero par' );

    } else{

        console.log( numbers[i], ' es numero impar' );

    }
}