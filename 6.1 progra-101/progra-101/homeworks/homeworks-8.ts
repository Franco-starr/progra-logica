export function largestNameOfArray( arrayNames: string[] ){
let nameLength = '';

for ( let i = 0; i < arrayNames.length; i++ ){
    if ( arrayNames[i] > nameLength ){
        nameLength = arrayNames[i];
    }
    
}
return nameLength;
}

let heroes = ['Deadpool', 'Ciclope', 'Magneto', 'Profesor Charles Xavier'];
let hero = largestNameOfArray( heroes );
console.log( hero ); // Profesor Charles Xavierconsole.log( 'maxValue' ); // 6
    
