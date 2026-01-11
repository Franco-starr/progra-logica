export let numbers = [1, 6, 8, 4, 2, 7, 10, 3, 5];

let maxNumber = numbers[0];

for ( let i = 0; i < numbers.length; i++ ){
   console.log( numbers[i] );

   if ( numbers[i] > maxNumber ) {
    maxNumber = numbers[i];
   }


}

console.log( 'El numero mas grande es:', maxNumber );
