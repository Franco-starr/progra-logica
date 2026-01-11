export function printMultiplicationTable( base: number, limite: number = 10 ){
    let i = 1;
    
    if (limite <= 0 ){
        limite = 10;
    }

    for (  i = 1; i <= limite; i++){
    
        console.log(base, 'x', i, '=', base * i );
    
    } 
    
}