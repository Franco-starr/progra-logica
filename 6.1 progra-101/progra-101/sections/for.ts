
export let limite = 100;

for ( let i = 1; i <= limite; i++ ) {

    if ( i === 5 ){
        continue; //sirve para saltearse parte del ciclo y volver a iniciarlo, en este caso saltea el 5
    }

    console.log('let i', i);

    if ( i === 5){
        break; //rompe el ciclo y te manda al final
    }
}

console.log('fin del programa');