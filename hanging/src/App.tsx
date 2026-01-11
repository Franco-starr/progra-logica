import { useEffect, useState } from 'react';
import './App.css'
import { HangImage } from './components/HangImage';
import { letters } from './helpers/letters'; 
import { getRandomWord } from './helpers/getRandomWord';


function App() {

  const [ word, setWord ] = useState( getRandomWord() ); //Sirve para decirle que hay un cambio de palabras en variables constantes(?)
  const [ hiddenWord, setHiddenWord ] = useState( '_ '.repeat(word.length) );
  const [ attempts, setAttempts ] = useState(0);
  const [ lose, setLose ] = useState( false );
  const [ won, setWon ] = useState( false );


  // determinar si la persona perdio
  useEffect( () => {
    if ( attempts >= 9){
      setLose( true );
    }
  }, [ attempts]) //hooks

  //determinar si la persona gano

  useEffect(()=> {

    const currentHiddenWord = hiddenWord.split(' ').join('');
    
    if ( currentHiddenWord === word ){
      setWon( true );
    }
    

  }, [ hiddenWord ])


  const checkLetters = ( letter: string ) => {
    if ( lose ) return;
    if ( won ) return;


    if ( !word.includes( letter ) ){
      setAttempts( Math.min( attempts + 1, 9 ) );
      return;
    } 

      const hiddenWordArray = hiddenWord.split(' ');
    for ( let i = 0; i < word.length; i++ ){
      if ( word[i] === letter ){
        hiddenWordArray[i] = letter;
      }
      setHiddenWord(hiddenWordArray.join(' ') );
    }

    
    // 
  }

  const newGame = () => {
    const newWord = getRandomWord();
    setWord( newWord );
    setHiddenWord( '_ '.repeat( word.length ) );
    setAttempts(0);
    setLose( false );
    setWon( false ); 
  }

  return (
    <div className="App">

      {/* imagenes */}
      <HangImage imageNumber={ attempts }/>

      {/* Palabra oculta */}
      <h3> { hiddenWord } </h3>

      {/* contador de intentos */}
      <h3>Intentos: { attempts }</h3>
      
      {/* mNESAJE DE PERDIO O GANO */}
      {
        ( lose ) 
        ? <h2>Perdio, la palabra era { word }</h2>
        : ''
      }

       {
        ( won ) 
        ? <h2>Ganaste Felicidades</h2>
        : ''
      }

      {/* Botones de letras */}
      {
        letters.map( (letters) => (
          <button
          onClick={ () => checkLetters(letters)}
          key={ letters }>
          { letters }
          </button>
        ) )
      }

      <br /><br />
      <button onClick={ newGame }> Nueva Partida?</button>


    </div>
  );
  
};

export default App
