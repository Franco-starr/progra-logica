export function heroesThatStartsWith( heroesList: string[], letter: string ){
    
    let newNamelist: string[] = []; //Arreglo vacio

    let letters = letter; //variable que guardara una letra que se le envie al llamar la funcion

    for ( let i = 0; i < heroesList.length; i++ ){
        let listName = heroesList[i]; //guardara el nombre del vector en una nueva variable

        if ( listName.startsWith( letters ) ){ //verifica si la palabra empieza con esa letra
            newNamelist.push( listName ); //guardara el nombre ese en el arreglo en caso de empezar con cierta letra
        }
    }

    return newNamelist; //Devolvera los valores
}

let heroes = ['Doom', 'Dr. Strange', 'Hulk', 'She Hulk', 'Spiderman', 'Captain Marvel'];
let herosWithLetterS = heroesThatStartsWith( heroes, 'S' );
console.log( herosWithLetterS ); // She Hulk, Spiderman