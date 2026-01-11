/*
Realizar un programa que muestre la nota del alumno como: A, B, C, D, F
Donde
A >= 90
B >= 80
C >= 70
D >= 60
F < 60
*/

export let grade:number = 50

if ( grade >= 90 ) {
    let gradeLetter:string = 'A';
    console.log('La nota del alumno es ', gradeLetter);
} else if ( grade >= 80 ) {
    let gradeLetter:string = 'B'
    console.log('La nota del alumno es ', gradeLetter);
} else if ( grade >= 70 ) {
    let gradeLetter:string = 'C';
    console.log('La nota del alumno es ', gradeLetter);
} else if ( grade >= 60 ) {
    let gradeLetter:string = 'D';
    console.log('La nota del alumno es ', gradeLetter);
} else /* if ( grade < 60 ) */ {
    let gradeLetter = 'F';
    console.log('La nota del alumno es ', gradeLetter);
}