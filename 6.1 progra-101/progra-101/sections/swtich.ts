export let weekDay: number = 5; //1 = lunes, 2 = martes, 3 = Miercoles

if( weekDay <= 0){
    console.log('Dia de la semana no es permitido');

    throw new Error('Dia de la semana no esta permitido');
}

switch ( weekDay ) {

    //WeekDay === 1
    case 1:
        console.log('Es lunes');
        break;
    //WeekDay === 2
    case 2:
        console.log('Es martes');
        break;
    //WeekDay === 3
    case 3:
        console.log('Es miercoles');
        break;
    //WeekDay === no es ninguna de arriba
    default:
        console.log('No es lunes, martes y miercoles');
}