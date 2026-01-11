export let person = {
    name: 'Melissa',
    age: 30,
    isActive: true,
    hobbies: [ 'soccer', 'baseball' ],

    toString(){ 
        let objectString = this.name + ' ' + this.age + ' ' + this.hobbies;
        console.log( objectString );
    }
}

// console.log( person.name.toUpperCase() ); //para imprimir cierto objeto solo colocar un punto al lado de la variable y el objeto a mostrar
//el touppercase pasa todo a mayusculas
// person.toString();

let car = {
    color: 'Red',
    brand: 'monda',
    isActive: true,
    door: 4,
    year: 2025
}

let smarTv = {
    type: 'Led',
    brand: 'Samsung',
    sizeInches: 9,
    year: 2015
}

let youtubeVideo = {
    quality: [144, 240, 480, 720, 1080],
    isPuase: false,
    nameVideo: 'programando algo parte 15',
    length: 3600,
    author: 'Tutoriales y mas',
    likes: 100,
    dislike: 30
}

console.log( car );
console.log( smarTv );
console.log( youtubeVideo );